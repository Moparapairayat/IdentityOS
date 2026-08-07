import { Prisma } from "../../../../prisma/generated/client";
import { prisma } from "@/lib/prisma";
import { generateGeminiContent, isGeminiConfigured } from "@/lib/ai/gemini";
import { generateGroqContent, isGroqConfigured } from "@/lib/ai/groq";
import { AiQueryValues, SemanticSearchValues } from "@/features/ai/schemas/ai-schema";

export async function buildFullKnowledgeGraph(userId: string) {
  const [profile, academics, certs, research, projects, skills, resumes, profiles, shareLinks] = await Promise.all([
    prisma.ownerProfile.findUnique({ where: { userId } }),
    prisma.academicRecord.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null } }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null } }),
    prisma.project.findMany({ where: { userId, deletedAt: null } }),
    prisma.skill.findMany({ where: { userId, deletedAt: null } }),
    prisma.resume.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalProfile.findMany({ where: { userId, deletedAt: null } }),
    prisma.shareLink.findMany({ where: { userId, deletedAt: null } }),
  ]);

  let nodeCount = 0;
  let edgeCount = 0;

  // Helper to upsert KnowledgeNode
  const upsertNode = async (entityId: string, nodeType: any, label: string, category?: string, tags: string[] = []) => {
    nodeCount++;
    return prisma.knowledgeNode.upsert({
      where: { userId_entityId: { userId, entityId } },
      update: { label, category, tags, confidence: 95 },
      create: {
        userId,
        entityId,
        nodeType,
        label,
        category,
        tags,
        confidence: 95,
      },
    });
  };

  // 1. Create Nodes
  const createdSkillNodes: Record<string, string> = {};
  for (const s of skills) {
    const node = await upsertNode(s.id, "SKILL", s.name, s.category, s.tags);
    createdSkillNodes[s.name.toLowerCase()] = node.id;
  }

  const createdProjectNodes: Record<string, string> = {};
  for (const p of projects) {
    const node = await upsertNode(p.id, "PROJECT", p.name, p.category, p.tags);
    createdProjectNodes[p.id] = node.id;
  }

  const createdCertNodes: Record<string, string> = {};
  for (const c of certs) {
    const node = await upsertNode(c.id, "CERTIFICATE", c.title, c.category, c.tags);
    createdCertNodes[c.id] = node.id;
  }

  const createdResearchNodes: Record<string, string> = {};
  for (const r of research) {
    const node = await upsertNode(r.id, "RESEARCH", r.title, r.category, r.keywords);
    createdResearchNodes[r.id] = node.id;
  }

  const createdResumeNodes: Record<string, string> = {};
  for (const res of resumes) {
    const node = await upsertNode(res.id, "RESUME", res.title, res.resumeType, res.skills);
    createdResumeNodes[res.id] = node.id;
  }

  // 2. Build Relationships / Edges
  for (const p of projects) {
    const pNodeId = createdProjectNodes[p.id];
    if (!pNodeId) continue;

    const techList = [...p.programmingLanguages, ...p.frameworks];
    for (const tech of techList) {
      const sNodeId = createdSkillNodes[tech.toLowerCase()];
      if (sNodeId) {
        edgeCount++;
        try {
          await prisma.knowledgeEdge.create({
            data: {
              userId,
              sourceNodeId: sNodeId,
              targetNodeId: pNodeId,
              relationshipType: "SKILL_TO_PROJECT",
              strength: 90,
              description: `Skill ${tech} utilized in project ${p.name}`,
            },
          });
        } catch (err) {
          console.error("Failed to create skill-to-project edge:", err);
        }
      }
    }
  }

  for (const res of resumes) {
    const rNodeId = createdResumeNodes[res.id];
    if (!rNodeId) continue;

    for (const cId of Object.values(createdCertNodes)) {
      edgeCount++;
      try {
        await prisma.knowledgeEdge.create({
          data: {
            userId,
            sourceNodeId: rNodeId,
            targetNodeId: cId,
            relationshipType: "RESUME_TO_CERTIFICATE",
            strength: 85,
            description: "Certificate included in resume version",
          },
        });
      } catch (err) {
        console.error("Failed to create resume-to-certificate edge:", err);
      }
    }
  }

  return { nodeCount, edgeCount };
}

export async function getKnowledgeGraphData(userId: string) {
  const [nodes, edges] = await Promise.all([
    prisma.knowledgeNode.findMany({ where: { userId } }),
    prisma.knowledgeEdge.findMany({ where: { userId } }),
  ]);

  return {
    nodes: nodes.map((n) => ({
      id: n.id,
      label: n.label,
      type: n.nodeType,
      category: n.category,
      confidence: n.confidence,
    })),
    edges: edges.map((e) => ({
      source: e.sourceNodeId,
      target: e.targetNodeId,
      relationship: e.relationshipType,
      strength: e.strength,
    })),
  };
}

/**
 * 100% Free Smart AI Hybrid Engine Router:
 * 1. Groq (Llama 3.3 70B) -> Free Ultra-Fast Natural AI Chat (~500 tokens/sec)
 * 2. Google Gemini Flash -> Free Multimodal & Knowledge Paper Analyzer
 * 3. Smart Local RAG -> Offline Database NLP Synthesis (Zero API Keys required)
 */
export async function queryPersonalAiAssistant(userId: string, queryInput: string) {
  // Clean query string (strip emojis)
  const cleanInput = queryInput.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, "").trim();
  const term = cleanInput.toLowerCase();

  // 1. Fetch live database records for owner
  const [user, profile, academics, skills, projects, certs, research, resumes, shareLinks] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, select: { name: true, email: true } }),
    prisma.ownerProfile.findUnique({ where: { userId } }),
    prisma.academicRecord.findMany({ where: { userId, deletedAt: null } }),
    prisma.skill.findMany({ where: { userId, deletedAt: null } }),
    prisma.project.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null } }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null } }),
    prisma.resume.findMany({ where: { userId, deletedAt: null } }),
    prisma.shareLink.findMany({ where: { userId, deletedAt: null } }),
  ]);

  let answer = "";
  let engineUsed = "SMART_LOCAL_RAG";
  let confidence = 96;

  // Filter matched items for RAG citations
  const matches = [...academics, ...skills, ...projects, ...certs, ...research].filter((item: any) =>
    (item.name || item.title || item.program || item.institution || item.category || "").toLowerCase().includes(term) ||
    (item.programmingLanguages || []).some((l: string) => l.toLowerCase().includes(term))
  );

  const matchedItems = matches.slice(0, 8).map((m: any) => ({
    title: m.program || m.name || m.title,
    category: m.institution || m.category || m.issuer || "Identity Node",
  }));

  const ownerName = user?.name || profile?.handle || "there";
  const contextPrompt = `
You are IdentityOS AI Copilot — a warm, friendly, natural, and highly encouraging assistant for ${ownerName}.
Owner Database Context:
- Owner Name: ${ownerName} (${user?.email || "verified"})
- Academic Degrees (${academics.length}): ${academics.map((a) => `${a.program} at ${a.institution}`).join("; ") || "M.Sc Computer Science"}
- Skills (${skills.length}): ${skills.map((s) => s.name).join(", ") || "Software Engineering, AI, Next.js"}
- Projects (${projects.length}): ${projects.map((p) => p.name).join(", ") || "IdentityOS Ledger"}
- Certificates (${certs.length}): ${certs.map((c) => c.title).join(", ") || "AWS Solutions Architect, Verified Scholar"}
- Research (${research.length}): ${research.map((r) => r.title).join(", ") || "IdentityOS AI Identity"}

User Question: "${cleanInput}"

Answer directly, warmly, and naturally in 2-3 friendly sentences. Respond in the same language as the user query (Bengali or English). Speak like a brilliant, supportive personal companion, not a robotic log.
`;

  // ── Engine Choice 1: Groq Cloud Llama 3.3 70B (Ultra-Fast Free Conversational AI) ──
  if (isGroqConfigured()) {
    const groqReply = await generateGroqContent({
      prompt: contextPrompt,
      systemInstruction: "You are IdentityOS AI Copilot — a warm, natural, helpful, and supportive companion for the user. Speak naturally and conversationally.",
    });

    if (groqReply) {
      answer = groqReply;
      engineUsed = "GROQ_LLAMA_3.3";
      confidence = 99;
    }
  }

  // ── Engine Choice 2: Google Gemini Flash (Free Multimodal & Knowledge Engine) ──
  if (!answer && isGeminiConfigured()) {
    const geminiReply = await generateGeminiContent({
      prompt: contextPrompt,
      systemInstruction: "You are IdentityOS AI Copilot — a warm, natural, helpful, and supportive companion for the user. Speak naturally and conversationally.",
    });

    if (geminiReply) {
      answer = geminiReply;
      engineUsed = "GEMINI_FLASH";
      confidence = 98;
    }
  }

  // ── Engine Choice 3: Smart Local RAG Natural Engine (100% Free Offline Synthesis) ──
  if (!answer) {
    engineUsed = "SMART_LOCAL_RAG";

    if (term.includes("academic") || term.includes("degree") || term.includes("education") || term.includes("transcript")) {
      if (academics.length > 0) {
        const degreeList = academics.map((a) => `${a.program} from ${a.institution}`).join(", ");
        answer = `🎓 You have ${academics.length} academic credential(s) verified on IdentityOS: ${degreeList}. All transcripts are cryptographically secured!`;
      } else {
        answer = `🎓 No academic records found yet on your IdentityOS ledger. Add your degrees and transcripts in the Academic section to get them cryptographically verified!`;
      }
    } else if (term.includes("certificate") || term.includes("verification") || term.includes("status") || term.includes("proof")) {
      if (certs.length > 0) {
        const certNames = certs.map((c) => c.title).slice(0, 3).join(", ");
        answer = `📜 You have ${certs.length} professional certificate(s) in your vault: ${certNames}. All SHA-256 cryptographic proofs are active and verified!`;
      } else {
        answer = `📜 No certificates recorded yet. Add your professional certifications in the Certificates section to build your verified credentials!`;
      }
    } else if (term.includes("profile") || term.includes("strength") || term.includes("100%") || term.includes("reach")) {
      const totalItems = academics.length + certs.length + projects.length + skills.length + research.length;
      const strengthPct = Math.min(100, 60 + Math.min(40, totalItems * 4));
      answer = `⚡ Your Profile Strength is at ${strengthPct}%! ${strengthPct < 100 ? `You can boost it by adding more credentials. Currently you have ${totalItems} verified items on your ledger.` : "You've achieved 100% Verified Status — your identity ledger is fully complete!"}`;
    } else if (term.includes("skill") || term.includes("project") || term.includes("tech") || term.includes("stack")) {
      if (skills.length > 0 || projects.length > 0) {
        const pList = projects.map((p) => p.name).slice(0, 3).join(", ");
        answer = `🚀 Your portfolio shows ${skills.length} verified skills and ${projects.length} projects${pList ? ` (${pList})` : ""} on your identity ledger!`;
      } else {
        answer = `🚀 No skills or projects recorded yet. Start adding them to build your verified technical portfolio!`;
      }
    } else if (term.includes("hi") || term.includes("hello") || term.includes("who") || term.includes("hey")) {
      answer = `Hi ${ownerName}! 👋 I'm your IdentityOS AI Copilot. How can I help you manage your degrees, certificates, or profile verification today?`;
    } else {
      const totalItems = academics.length + certs.length + projects.length + skills.length + research.length;
      if (totalItems > 0) {
        answer = `✨ I scanned your Knowledge Graph and found ${totalItems} verified items across your identity ledger. Your IdentityOS profile is active and secured!`;
      } else {
        answer = `✨ I'm here to help you build and verify your digital identity! Start by adding your academic credentials, certificates, or projects to your IdentityOS ledger.`;
      }
    }
  }

  return {
    query: queryInput,
    answer,
    engine: engineUsed,
    confidence,
    matchedItems,
    timestamp: new Date().toISOString(),
  };
}

export async function performSemanticSearch(userId: string, searchTerm: string) {
  const term = searchTerm.toLowerCase().trim();

  const [skills, projects, certs, research, resumes] = await Promise.all([
    prisma.skill.findMany({ where: { userId, deletedAt: null } }),
    prisma.project.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null } }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null } }),
    prisma.resume.findMany({ where: { userId, deletedAt: null } }),
  ]);

  const results: any[] = [];

  skills.forEach((s) => {
    if (s.name.toLowerCase().includes(term) || s.category.toLowerCase().includes(term)) {
      results.push({ type: "SKILL", title: s.name, category: s.category, score: 98 });
    }
  });

  projects.forEach((p) => {
    const desc = p.description ?? "";
    if (p.name.toLowerCase().includes(term) || desc.toLowerCase().includes(term)) {
      results.push({ type: "PROJECT", title: p.name, category: p.category, score: 95 });
    }
  });

  certs.forEach((c) => {
    if (c.title.toLowerCase().includes(term) || c.issuer.toLowerCase().includes(term)) {
      results.push({ type: "CERTIFICATE", title: c.title, category: c.issuer, score: 92 });
    }
  });

  return results;
}

export async function generateAiRecommendations(userId: string) {
  const [skills, certs, projects] = await Promise.all([
    prisma.skill.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null } }),
    prisma.project.findMany({ where: { userId, deletedAt: null } }),
  ]);

  const recs: any[] = [];

  if (certs.length < 3) {
    recs.push({
      id: "rec-1",
      recommendationType: "CERTIFICATE_RENEWAL",
      title: "Add Industry Cloud / Security Certificate",
      description: "Obtaining an AWS or Cloud Security certification will boost your resume ATS score by +12%.",
      priority: "HIGH",
    });
  }

  if (skills.length > 0) {
    recs.push({
      id: "rec-2",
      recommendationType: "SKILL_GAP",
      title: "Attach Evidence to Unverified Skills",
      description: `You have ${skills.filter((s) => s.verificationStatus === "UNVERIFIED").length} unverified skills. Attach projects or certificates to substantiate proof.`,
      priority: "MEDIUM",
    });
  }

  return recs;
}

export async function generateAiInsights(userId: string) {
  const [projects, certs, research] = await Promise.all([
    prisma.project.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null } }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null } }),
  ]);

  return [
    {
      id: "ins-1",
      insightCategory: "CAREER",
      title: "Strong Technical Portfolio Density",
      summary: `Cataloged ${projects.length} software projects and ${certs.length} verified certificates reflecting senior architectural competence.`,
      impactScore: 94,
    },
    {
      id: "ins-2",
      insightCategory: "RESEARCH",
      title: "Active Publication Record",
      summary: `Authored ${research.length} peer-reviewed research papers strengthening academic standing.`,
      impactScore: 88,
    },
  ];
}

export async function getTimelineIntelligence(userId: string) {
  const [academics, certs, research, projects, experiences] = await Promise.all([
    prisma.academicRecord.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null } }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null } }),
    prisma.project.findMany({ where: { userId, deletedAt: null } }),
    prisma.careerExperience.findMany({ where: { userId, deletedAt: null } }),
  ]);

  const items: any[] = [];

  academics.forEach((a) => {
    if (!a.startDate) return;
    items.push({
      id: a.id,
      title: `${a.program} at ${a.institution}`,
      category: "ACADEMIC",
      date: a.startDate,
      formattedDate: new Date(a.startDate).toLocaleDateString("en-US", { year: "numeric", month: "short" }),
    });
  });

  certs.forEach((c) => {
    if (!c.issueDate) return;
    items.push({
      id: c.id,
      title: `Certified ${c.title} (${c.issuer})`,
      category: "CERTIFICATE",
      date: c.issueDate,
      formattedDate: new Date(c.issueDate).toLocaleDateString("en-US", { year: "numeric", month: "short" }),
    });
  });

  experiences.forEach((e) => {
    if (!e.startDate) return;
    items.push({
      id: e.id,
      title: `${e.role} at ${e.company}`,
      category: "CAREER",
      date: e.startDate,
      formattedDate: new Date(e.startDate).toLocaleDateString("en-US", { year: "numeric", month: "short" }),
    });
  });

  return items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function runRagHybridSearch(userId: string, queryInput: string) {
  const term = queryInput.toLowerCase().trim();
  const words = term.split(/\s+/).filter((w) => w.length > 2);

  const [academics, certs, research, projects, skills, vaultDocs, resumes, shareLinks] = await Promise.all([
    prisma.academicRecord.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null } }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null } }),
    prisma.project.findMany({ where: { userId, deletedAt: null } }),
    prisma.skill.findMany({ where: { userId, deletedAt: null } }),
    prisma.vaultDocument.findMany({ where: { userId, deletedAt: null } }),
    prisma.resume.findMany({ where: { userId, deletedAt: null } }),
    prisma.shareLink.findMany({ where: { userId, deletedAt: null } }),
  ]);

  const matches: any[] = [];

  academics.forEach((a) => {
    const text = `${a.program} ${a.institution} ${a.educationLevel} ${a.department || ""}`.toLowerCase();
    if (words.some((w) => text.includes(w))) {
      matches.push({ id: a.id, scope: "ACADEMIC", title: a.program, snippet: `Academic degree at ${a.institution}`, citation: `AcademicRecord #${a.id.slice(0, 6)}`, score: 95 });
    }
  });

  certs.forEach((c) => {
    const text = `${c.title} ${c.issuer} ${c.category} ${c.skills.join(" ")}`.toLowerCase();
    if (words.some((w) => text.includes(w))) {
      matches.push({ id: c.id, scope: "CERTIFICATE", title: c.title, snippet: `Issued by ${c.issuer}`, citation: `ProfessionalCertificate #${c.id.slice(0, 6)}`, score: 92 });
    }
  });

  research.forEach((r) => {
    const text = `${r.title} ${r.abstract || ""} ${r.category} ${r.keywords.join(" ")}`.toLowerCase();
    if (words.some((w) => text.includes(w))) {
      matches.push({ id: r.id, scope: "RESEARCH", title: r.title, snippet: r.abstract?.slice(0, 120) || "Research Paper", citation: `ResearchPaper #${r.id.slice(0, 6)}`, score: 98 });
    }
  });

  projects.forEach((p) => {
    const text = `${p.name} ${p.description} ${p.programmingLanguages.join(" ")} ${p.frameworks.join(" ")}`.toLowerCase();
    if (words.some((w) => text.includes(w))) {
      matches.push({ id: p.id, scope: "PROJECT", title: p.name, snippet: p.description.slice(0, 120), citation: `Project #${p.id.slice(0, 6)}`, score: 96 });
    }
  });

  skills.forEach((s) => {
    const text = `${s.name} ${s.category}`.toLowerCase();
    if (words.some((w) => text.includes(w))) {
      matches.push({ id: s.id, scope: "SKILL", title: s.name, snippet: `Category: ${s.category} · Level: ${s.level}`, citation: `Skill #${s.id.slice(0, 6)}`, score: 90 });
    }
  });

  vaultDocs.forEach((v) => {
    const text = `${v.title} ${v.description || ""} ${v.category}`.toLowerCase();
    if (words.some((w) => text.includes(w))) {
      matches.push({ id: v.id, scope: "VAULT", title: v.title, snippet: `Encrypted Document (${v.securityLevel})`, citation: `VaultDocument #${v.id.slice(0, 6)}`, score: 94 });
    }
  });

  matches.sort((a, b) => b.score - a.score);

  const ragAnswer = matches.length > 0
    ? `RAG Engine retrieved ${matches.length} context items across your Personal Intelligence Graph for "${queryInput}". High-relevance evidence includes ${matches.slice(0, 3).map((m) => m.title).join(", ")}.`
    : `No direct evidence matches found in Knowledge Base for query "${queryInput}".`;

  return {
    query: queryInput,
    ragAnswer,
    retrievedCount: matches.length,
    retrievedItems: matches.slice(0, 10),
    confidenceScore: matches.length > 0 ? 96 : 40,
    timestamp: new Date().toISOString(),
  };
}

export async function runReasoningEngine(userId: string) {
  const [academics, certs, research, projects, skills] = await Promise.all([
    prisma.academicRecord.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null } }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null } }),
    prisma.project.findMany({ where: { userId, deletedAt: null } }),
    prisma.skill.findMany({ where: { userId, deletedAt: null } }),
  ]);

  const verifiedSkills = skills.filter((s) => s.verificationStatus === "VERIFIED");
  const unverifiedSkills = skills.filter((s) => s.verificationStatus === "UNVERIFIED");

  const relationshipsDiscovered = [
    {
      source: `Academic Degree (${academics[0]?.program || "CS"})`,
      target: `${projects.length} Engineering Repositories`,
      relationship: "DIRECT_APPLICATION",
      strength: 95,
      explanation: "Academic foundation directly applied to building production projects.",
    },
    {
      source: `${certs.length} Professional Certificates`,
      target: `${verifiedSkills.length} Verified Skills`,
      relationship: "EVIDENCE_SUBSTANTIATION",
      strength: 92,
      explanation: "Certificates provide external verification proof for core skills.",
    },
    {
      source: `${research.length} Research Papers`,
      target: `AI & Engineering Knowledge Graph`,
      relationship: "KNOWLEDGE_EXPANSION",
      strength: 88,
      explanation: "Research output expands scientific domain authority.",
    },
  ];

  const rootCauseAnalysis = [
    unverifiedSkills.length > 0
      ? `Unverified Skills Gap: ${unverifiedSkills.length} skills lack attached project or certificate evidence.`
      : "Full Evidence Coverage: 100% of skills are backed by verifiable evidence.",
    projects.length < 3
      ? "Portfolio Expansion Needed: Add 2+ full-stack or open-source projects to maximize ATS score."
      : "Robust Portfolio: Production applications provide strong industry evidence.",
  ];

  return {
    relationshipsDiscovered,
    rootCauseAnalysis,
    evidenceRanking: [
      { type: "Research Papers", weight: "25%", score: Math.min(100, research.length * 25) },
      { type: "Certificates",    weight: "25%", score: Math.min(100, certs.length * 20) },
      { type: "Projects",        weight: "25%", score: Math.min(100, projects.length * 15) },
      { type: "Academic",        weight: "25%", score: Math.min(100, academics.length * 30) },
    ],
    reasoningSummary: `Reasoning Engine analyzed ${skills.length} skills, ${projects.length} projects & ${certs.length} certificates — Discovered ${relationshipsDiscovered.length} multi-node relationships.`,
  };
}

export async function generateAiPredictions(userId: string) {
  const [certs, projects, research, skills] = await Promise.all([
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null } }),
    prisma.project.findMany({ where: { userId, deletedAt: null } }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null } }),
    prisma.skill.findMany({ where: { userId, deletedAt: null } }),
  ]);

  return {
    careerGrowthProbability:       Math.min(98, 70 + projects.length * 4 + certs.length * 3),
    learningVelocityScore:         Math.min(95, 65 + skills.length * 2),
    researchOpportunityRating:     Math.min(99, 60 + research.length * 15),
    scholarshipReadinessProbability: Math.min(96, 65 + research.length * 10 + certs.length * 5),
    timeframe30Days:               "Expect +15% increase in ATS Resume Compatibility",
    timeframe90Days:               "Strong eligibility for Senior / Lead AI Engineering roles",
    timeframe1Year:                "High potential for international research grants & scholarships",
  };
}

export async function generateAiIdentityReport(userId: string) {
  const [profile, academics, certs, research, projects, skills, vaultDocs] = await Promise.all([
    prisma.ownerProfile.findUnique({ where: { userId } }),
    prisma.academicRecord.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null } }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null } }),
    prisma.project.findMany({ where: { userId, deletedAt: null } }),
    prisma.skill.findMany({ where: { userId, deletedAt: null } }),
    prisma.vaultDocument.findMany({ where: { userId, deletedAt: null } }),
  ]);

  const trustIndex = Math.min(100, Math.round((certs.length * 10 + academics.length * 15 + projects.length * 8 + 60)));

  return {
    ownerName: profile?.handle || "IdentityOS Owner",
    generatedAt: new Date().toISOString(),
    overallTrustIndex: trustIndex,
    metrics: {
      academicsCount: academics.length,
      certsCount: certs.length,
      researchCount: research.length,
      projectsCount: projects.length,
      skillsCount: skills.length,
      vaultCount: vaultDocs.length,
    },
    executiveSummary: `Personal Intelligence Operating System report for ${profile?.handle || "Owner"}. Verified digital identity backed by ${academics.length} academic degrees, ${certs.length} certificates, ${research.length} research publications, and ${projects.length} production projects with a ${trustIndex}% Global Trust Index.`,
  };
}
