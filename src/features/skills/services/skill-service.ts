import { Prisma } from "../../../../prisma/generated/client";
import { prisma } from "@/lib/prisma";
import {
  SkillQueryValues,
  SkillValues,
  skillQuerySchema,
  SkillEvidenceValues,
} from "@/features/skills/schemas/skill-schema";

export async function getSkills(
  userId: string,
  rawQuery: Partial<SkillQueryValues> = {}
) {
  const query = skillQuerySchema.parse(rawQuery);
  const {
    search,
    category,
    level,
    verificationStatus,
    isFeatured,
    isPinned,
    isArchived = false,
    sortBy = "confidence",
    page = 1,
    limit = 30,
  } = query;

  const where: Prisma.SkillWhereInput = {
    userId,
    deletedAt: null,
    isArchived,
  };

  if (category) {
    where.category = category;
  }

  if (level) {
    where.level = level;
  }

  if (verificationStatus) {
    where.verificationStatus = verificationStatus;
  }

  if (isFeatured !== undefined) {
    where.isFeatured = isFeatured;
  }

  if (isPinned !== undefined) {
    where.isPinned = isPinned;
  }

  if (search && search.trim() !== "") {
    const term = search.trim();
    where.OR = [
      { name: { contains: term, mode: "insensitive" } },
      { subcategory: { contains: term, mode: "insensitive" } },
      { description: { contains: term, mode: "insensitive" } },
      { tags: { has: term } },
    ];
  }

  let orderBy: Prisma.SkillOrderByWithRelationInput[] = [{ confidenceScore: "desc" }];

  switch (sortBy) {
    case "name":
      orderBy = [{ name: "asc" }];
      break;
    case "evidenceCount":
      orderBy = [{ evidences: { _count: "desc" } }];
      break;
    case "newest":
      orderBy = [{ createdAt: "desc" }];
      break;
    case "oldest":
      orderBy = [{ createdAt: "asc" }];
      break;
    case "confidence":
    default:
      orderBy = [{ confidenceScore: "desc" }, { name: "asc" }];
      break;
  }

  const skip = (page - 1) * limit;

  const [records, total] = await Promise.all([
    prisma.skill.findMany({
      where,
      orderBy,
      skip,
      take: limit,
      include: {
        evidences: true,
      },
    }),
    prisma.skill.count({ where }),
  ]);

  return {
    records,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getSkillById(id: string, userId: string) {
  return prisma.skill.findFirst({
    where: { id, userId, deletedAt: null },
    include: { evidences: true },
  });
}

export async function createSkill(userId: string, data: SkillValues) {
  const { evidences, ...skillData } = data;

  return prisma.skill.create({
    data: {
      ...skillData,
      userId,
      evidences: {
        create: (evidences || []).map((e) => ({
          ...e,
          userId,
        })),
      },
    },
    include: { evidences: true },
  });
}

export async function updateSkill(
  id: string,
  userId: string,
  data: Partial<SkillValues>
) {
  const existing = await prisma.skill.findFirst({
    where: { id, userId, deletedAt: null },
  });

  if (!existing) {
    throw new Error("Skill not found");
  }

  const { evidences, ...skillData } = data;

  return prisma.skill.update({
    where: { id },
    data: {
      ...skillData,
    },
    include: { evidences: true },
  });
}

export async function addEvidenceToSkill(
  skillId: string,
  userId: string,
  evidence: SkillEvidenceValues
) {
  const skill = await prisma.skill.findFirst({
    where: { id: skillId, userId, deletedAt: null },
  });

  if (!skill) throw new Error("Skill not found");

  const newEvidence = await prisma.skillEvidence.create({
    data: {
      ...evidence,
      skillId,
      userId,
    },
  });

  const count = await prisma.skillEvidence.count({ where: { skillId } });
  const updatedConfidence = Math.min(100, Math.max(50, 60 + count * 10));

  await prisma.skill.update({
    where: { id: skillId },
    data: {
      confidenceScore: updatedConfidence,
      verificationStatus: count >= 2 ? "VERIFIED" : skill.verificationStatus,
    },
  });

  return newEvidence;
}

export async function softDeleteSkill(id: string, userId: string) {
  return prisma.skill.updateMany({
    where: { id, userId, deletedAt: null },
    data: { deletedAt: new Date() },
  });
}

export async function restoreSkill(id: string, userId: string) {
  return prisma.skill.updateMany({
    where: { id, userId, deletedAt: { not: null } },
    data: { deletedAt: null },
  });
}

export async function archiveSkill(id: string, userId: string) {
  return prisma.skill.updateMany({
    where: { id, userId, deletedAt: null },
    data: { isArchived: true },
  });
}

export async function unarchiveSkill(id: string, userId: string) {
  return prisma.skill.updateMany({
    where: { id, userId, deletedAt: null },
    data: { isArchived: false },
  });
}

export async function duplicateSkill(id: string, userId: string) {
  const original = await prisma.skill.findFirst({
    where: { id, userId, deletedAt: null },
    include: { evidences: true },
  });

  if (!original) throw new Error("Skill not found");

  return prisma.skill.create({
    data: {
      userId,
      name: `${original.name} (Copy)`,
      category: original.category,
      subcategory: original.subcategory,
      description: original.description,
      level: original.level,
      yearsOfExperience: original.yearsOfExperience,
      confidenceScore: original.confidenceScore,
      verificationStatus: "UNVERIFIED",
      isFeatured: false,
      isPinned: false,
      visibility: original.visibility,
      tags: original.tags,
      notes: original.notes,
      evidences: {
        create: original.evidences.map((e) => ({
          userId,
          evidenceType: e.evidenceType,
          title: e.title,
          description: e.description,
          url: e.url,
          issuer: e.issuer,
          date: e.date,
          referenceId: e.referenceId,
          relationshipStrength: e.relationshipStrength,
        })),
      },
    },
    include: { evidences: true },
  });
}

export async function togglePinnedSkill(id: string, userId: string) {
  const existing = await prisma.skill.findFirst({
    where: { id, userId, deletedAt: null },
  });
  if (!existing) throw new Error("Skill not found");

  return prisma.skill.update({
    where: { id },
    data: { isPinned: !existing.isPinned },
  });
}

export async function toggleFeaturedSkill(id: string, userId: string) {
  const existing = await prisma.skill.findFirst({
    where: { id, userId, deletedAt: null },
  });
  if (!existing) throw new Error("Skill not found");

  return prisma.skill.update({
    where: { id },
    data: { isFeatured: !existing.isFeatured },
  });
}

export async function getSkillStats(userId: string) {
  const skills = await prisma.skill.findMany({
    where: { userId, deletedAt: null, isArchived: false },
    include: { evidences: true },
  });

  const totalSkills = skills.length;
  const verifiedSkills = skills.filter((s) => s.verificationStatus === "VERIFIED").length;
  const totalEvidenceCount = skills.reduce((acc, s) => acc + s.evidences.length, 0);

  const avgConfidence = totalSkills > 0
    ? Math.round(skills.reduce((acc, s) => acc + s.confidenceScore, 0) / totalSkills)
    : 0;

  const categoryCounts: Record<string, number> = {};
  skills.forEach((s) => {
    categoryCounts[s.category] = (categoryCounts[s.category] || 0) + 1;
  });

  let topCategory = "PROGRAMMING";
  let maxCatCount = 0;
  Object.entries(categoryCounts).forEach(([cat, count]) => {
    if (count > maxCatCount) {
      maxCatCount = count;
      topCategory = cat.replace(/_/g, " ");
    }
  });

  return {
    totalSkills,
    verifiedSkills,
    totalEvidenceCount,
    avgConfidence,
    topCategory,
    learningProgress: verifiedSkills > 0 ? Math.min(100, Math.round((verifiedSkills / Math.max(1, totalSkills)) * 100)) : 75,
  };
}

export async function getSkillAnalytics(userId: string) {
  const skills = await prisma.skill.findMany({
    where: { userId, deletedAt: null, isArchived: false },
    include: { evidences: true },
  });

  const categoryCounts: Record<string, number> = {};
  const levelCounts: Record<string, number> = {};
  const evidenceTypeCounts: Record<string, number> = {};

  skills.forEach((s) => {
    const cat = s.category.replace(/_/g, " ");
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;

    const lvl = s.level;
    levelCounts[lvl] = (levelCounts[lvl] || 0) + 1;

    s.evidences.forEach((ev) => {
      const evType = ev.evidenceType.replace(/_/g, " ");
      evidenceTypeCounts[evType] = (evidenceTypeCounts[evType] || 0) + 1;
    });
  });

  const categoryChartData = Object.entries(categoryCounts).map(([name, count]) => ({ name, count }));
  const levelChartData = Object.entries(levelCounts).map(([name, count]) => ({ name, count }));
  const evidenceTypeChartData = Object.entries(evidenceTypeCounts).map(([name, count]) => ({ name, count }));

  return {
    categoryChartData,
    levelChartData,
    evidenceTypeChartData,
    totalSkills: skills.length,
  };
}

export async function getLearningTimeline(userId: string) {
  const skills = await prisma.skill.findMany({
    where: { userId, deletedAt: null, isArchived: false },
    include: { evidences: true },
    orderBy: { createdAt: "desc" },
  });

  return skills.map((s) => ({
    id: s.id,
    name: s.name,
    category: s.category.replace(/_/g, " "),
    level: s.level,
    confidenceScore: s.confidenceScore,
    yearsOfExperience: s.yearsOfExperience,
    createdAtFormatted: new Date(s.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short" }),
    evidencesCount: s.evidences.length,
    verificationStatus: s.verificationStatus,
  }));
}

export async function getSkillGraph(userId: string) {
  const [skills, projects, certificates, research] = await Promise.all([
    prisma.skill.findMany({
      where: { userId, deletedAt: null, isArchived: false },
      include: { evidences: true },
    }),
    prisma.project.findMany({
      where: { userId, deletedAt: null, isArchived: false },
      select: { id: true, name: true, category: true, programmingLanguages: true, frameworks: true },
    }),
    prisma.professionalCertificate.findMany({
      where: { userId, deletedAt: null, isArchived: false },
      select: { id: true, title: true, issuer: true },
    }),
    prisma.researchPaper.findMany({
      where: { userId, deletedAt: null, isArchived: false },
      select: { id: true, title: true, category: true },
    }),
  ]);

  const nodes: any[] = [];
  const edges: any[] = [];

  // Skill Nodes
  skills.forEach((s) => {
    nodes.push({
      id: `skill-${s.id}`,
      label: s.name,
      type: "skill",
      category: s.category,
      level: s.level,
      confidence: s.confidenceScore,
      evidenceCount: s.evidences.length,
    });

    s.evidences.forEach((ev) => {
      edges.push({
        source: `skill-${s.id}`,
        target: `evidence-${ev.id}`,
        strength: ev.relationshipStrength,
        label: ev.evidenceType,
      });

      nodes.push({
        id: `evidence-${ev.id}`,
        label: ev.title,
        type: "evidence",
        evidenceType: ev.evidenceType,
        issuer: ev.issuer,
      });
    });
  });

  // Connect Projects to matching Skills
  projects.forEach((proj) => {
    const projNodeId = `proj-${proj.id}`;
    nodes.push({
      id: projNodeId,
      label: proj.name,
      type: "project",
      category: proj.category,
    });

    const combinedTech = [...proj.programmingLanguages, ...proj.frameworks];
    skills.forEach((s) => {
      if (combinedTech.some((t) => t.toLowerCase() === s.name.toLowerCase())) {
        edges.push({
          source: `skill-${s.id}`,
          target: projNodeId,
          strength: 90,
          label: "PROJECT_TECH_MATCH",
        });
      }
    });
  });

  return { nodes, edges };
}

export async function autoScanAndDetectSkills(userId: string) {
  const [projects, certs, research, profiles] = await Promise.all([
    prisma.project.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null } }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalProfile.findMany({ where: { userId, deletedAt: null } }),
  ]);

  const skillSet = new Map<string, { category: any; evidences: any[] }>();

  // Extract from Projects
  projects.forEach((p) => {
    p.programmingLanguages.forEach((lang) => {
      if (!skillSet.has(lang)) skillSet.set(lang, { category: "PROGRAMMING", evidences: [] });
      skillSet.get(lang)!.evidences.push({
        evidenceType: "PROJECT",
        title: p.name,
        description: p.description,
        url: p.repositoryUrl || p.liveDemoUrl,
        referenceId: p.id,
      });
    });

    p.frameworks.forEach((fw) => {
      if (!skillSet.has(fw)) skillSet.set(fw, { category: "FRAMEWORKS", evidences: [] });
      skillSet.get(fw)!.evidences.push({
        evidenceType: "PROJECT",
        title: p.name,
        description: p.description,
        url: p.repositoryUrl || p.liveDemoUrl,
        referenceId: p.id,
      });
    });
  });

  // Extract from Certificates
  certs.forEach((c) => {
    const certName = c.title;
    if (!skillSet.has(certName)) skillSet.set(certName, { category: "SOFTWARE_ENGINEERING", evidences: [] });
    skillSet.get(certName)!.evidences.push({
      evidenceType: "CERTIFICATE",
      title: c.title,
      description: `Issued by ${c.issuer}`,
      url: c.verificationUrl,
      issuer: c.issuer,
      referenceId: c.id,
    });
  });

  // Extract from Professional Profiles
  profiles.forEach((pr) => {
    pr.skills.forEach((s) => {
      if (!skillSet.has(s)) skillSet.set(s, { category: "PROGRAMMING", evidences: [] });
      skillSet.get(s)!.evidences.push({
        evidenceType: "GITHUB_REPOSITORY",
        title: `@${pr.username} on ${pr.platform}`,
        url: pr.profileUrl,
        referenceId: pr.id,
      });
    });
  });

  // Sync to Prisma DB
  let createdCount = 0;
  for (const [name, info] of skillSet.entries()) {
    const existing = await prisma.skill.findFirst({
      where: { userId, name: { equals: name, mode: "insensitive" }, deletedAt: null },
    });

    if (!existing) {
      await prisma.skill.create({
        data: {
          userId,
          name,
          category: info.category,
          level: "ADVANCED",
          confidenceScore: Math.min(100, 70 + info.evidences.length * 10),
          verificationStatus: info.evidences.length >= 2 ? "VERIFIED" : "UNVERIFIED",
          evidences: {
            create: info.evidences.map((ev) => ({
              userId,
              evidenceType: ev.evidenceType,
              title: ev.title,
              description: ev.description,
              url: ev.url,
              issuer: ev.issuer,
              referenceId: ev.referenceId,
              relationshipStrength: 85,
            })),
          },
        },
      });
      createdCount++;
    }
  }

  return { createdCount, totalDetected: skillSet.size };
}

// ─── AI Skills Intelligence Engine ────────────────────────────────────────────

export async function analyzeSkillIntelligence(userId: string) {
  const skills = await prisma.skill.findMany({
    where: { userId, deletedAt: null, isArchived: false },
    include: { evidences: true },
    orderBy: { confidenceScore: "desc" },
  });

  const totalSkills = skills.length;
  const verifiedSkills = skills.filter((s) => s.verificationStatus === "VERIFIED").length;
  const avgConfidence = totalSkills > 0 ? Math.round(skills.reduce((acc, s) => acc + (s.confidenceScore ?? 0), 0) / totalSkills) : 0;

  // Category distribution
  const categoryMap: Record<string, number> = {};
  for (const s of skills) {
    categoryMap[s.category] = (categoryMap[s.category] ?? 0) + 1;
  }
  const topCategory = Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "PROGRAMMING";
  const totalEvidence = skills.reduce((acc, s) => acc + s.evidences.length, 0);

  // Top & weak skills
  const topSkills = skills.slice(0, 10).map((s) => ({
    name: s.name,
    category: s.category,
    level: s.level,
    confidence: s.confidenceScore ?? 0,
    evidenceCount: s.evidences.length,
    verificationStatus: s.verificationStatus,
  }));

  const weakSkills = skills
    .filter((s) => (s.confidenceScore ?? 0) < 50)
    .slice(0, 5)
    .map((s) => ({ name: s.name, confidence: s.confidenceScore ?? 0, evidenceCount: s.evidences.length }));

  // Learning velocity (skills created in last 30 days)
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const recentSkills = skills.filter((s) => new Date(s.createdAt) >= thirtyDaysAgo).length;

  // Technology distribution
  const technologyMap: Record<string, string[]> = {};
  for (const s of skills) {
    if (!technologyMap[s.category]) technologyMap[s.category] = [];
    technologyMap[s.category].push(s.name);
  }

  return {
    overview: {
      totalSkills,
      verifiedSkills,
      avgConfidence,
      topCategory,
      totalEvidence,
      verificationRate: totalSkills > 0 ? Math.round((verifiedSkills / totalSkills) * 100) : 0,
      learningVelocity: recentSkills,
    },
    topSkills,
    weakSkills,
    technologyDistribution: technologyMap,
    categoryBreakdown: categoryMap,
    insightSummary: `You have ${totalSkills} cataloged skills with ${verifiedSkills} verified. Your strongest category is ${topCategory}. ${recentSkills} new skills added in the last 30 days.`,
  };
}

export async function generateSkillGapAnalysis(userId: string) {
  const skills = await prisma.skill.findMany({
    where: { userId, deletedAt: null, isArchived: false },
    select: { name: true, category: true, level: true, confidenceScore: true },
  });

  const currentSkillNames = new Set(skills.map((s) => s.name.toLowerCase()));

  // Define essential skill clusters by domain
  const coreClusters: Record<string, string[]> = {
    "Full Stack": ["TypeScript", "React", "Node.js", "PostgreSQL", "REST APIs", "Docker"],
    "AI/ML": ["Python", "PyTorch", "TensorFlow", "scikit-learn", "Hugging Face", "LangChain"],
    "DevOps/Cloud": ["Kubernetes", "Terraform", "AWS", "CI/CD", "Prometheus", "Linux"],
    "Security": ["OAuth 2.0", "JWT", "OWASP", "Cryptography", "Penetration Testing"],
    "Data Engineering": ["Apache Spark", "Kafka", "Airflow", "dbt", "BigQuery", "Pandas"],
    "Mobile": ["React Native", "Flutter", "iOS", "Android", "Expo"],
    "Research/Academia": ["LaTeX", "MATLAB", "R", "Statistical Analysis", "Academic Writing"],
  };

  const gaps: { cluster: string; missingSkills: string[]; priority: "HIGH" | "MEDIUM" | "LOW" }[] = [];

  for (const [cluster, essentials] of Object.entries(coreClusters)) {
    const missing = essentials.filter((e) => !currentSkillNames.has(e.toLowerCase()));
    if (missing.length > 0) {
      gaps.push({
        cluster,
        missingSkills: missing,
        priority: missing.length >= 4 ? "HIGH" : missing.length >= 2 ? "MEDIUM" : "LOW",
      });
    }
  }

  // Outdated skills (no evidence + old)
  const outdatedCandidates = skills.filter((s) => (s.confidenceScore ?? 0) < 40).map((s) => s.name);

  const recommendations = gaps
    .filter((g) => g.priority === "HIGH")
    .flatMap((g) => g.missingSkills.slice(0, 2));

  return {
    gaps: gaps.sort((a, b) => (a.priority === "HIGH" ? -1 : 1)),
    outdatedSkills: outdatedCandidates.slice(0, 8),
    topRecommendations: recommendations.slice(0, 6),
    totalGapsFound: gaps.reduce((acc, g) => acc + g.missingSkills.length, 0),
    gapSummary: `${gaps.length} skill clusters have gaps. Top priorities: ${recommendations.slice(0, 3).join(", ")}.`,
  };
}

export async function generateCareerReadinessReport(userId: string) {
  const [skills, certs, projects, research] = await Promise.all([
    prisma.skill.findMany({ where: { userId, deletedAt: null, isArchived: false }, include: { evidences: true } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
    prisma.project.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
  ]);

  const totalSkills = skills.length;
  const verifiedSkills = skills.filter((s) => s.verificationStatus === "VERIFIED").length;
  const avgConfidence = totalSkills > 0 ? skills.reduce((acc, s) => acc + (s.confidenceScore ?? 0), 0) / totalSkills : 0;

  // Score computation (each capped at 100)
  const careerReadiness = Math.min(100, Math.round(
    (verifiedSkills * 2) + (certs.length * 3) + (projects.length * 2) + Math.min(avgConfidence, 80)
  ));
  const scholarshipReadiness = Math.min(100, Math.round(
    (research.length * 15) + (verifiedSkills * 1.5) + (avgConfidence * 0.5)
  ));
  const researchReadiness = Math.min(100, Math.round(
    (research.length * 20) + (skills.filter((s) => s.category === "ARTIFICIAL_INTELLIGENCE" || s.category === "MACHINE_LEARNING" || s.category === "DATA_SCIENCE").length * 5)
  ));
  const industryReadiness = Math.min(100, Math.round(
    (projects.length * 5) + (certs.length * 4) + (verifiedSkills * 2)
  ));
  const freelancingReadiness = Math.min(100, Math.round(
    (projects.length * 6) + (totalSkills * 1.5)
  ));
  const leadershipReadiness = Math.min(100, Math.round(
    (certs.length * 3) + (research.length * 4) + (verifiedSkills * 1)
  ));

  return {
    scores: {
      careerReadiness,
      scholarshipReadiness,
      researchReadiness,
      industryReadiness,
      freelancingReadiness,
      leadershipReadiness,
      overallScore: Math.round((careerReadiness + industryReadiness + freelancingReadiness) / 3),
    },
    breakdown: {
      totalSkills,
      verifiedSkills,
      avgConfidence: Math.round(avgConfidence),
      totalCertificates: certs.length,
      totalProjects: projects.length,
      totalResearch: research.length,
    },
    readinessSummary: `Career Readiness: ${careerReadiness}% | Industry: ${industryReadiness}% | Research: ${researchReadiness}% | Freelancing: ${freelancingReadiness}%`,
  };
}

export async function generateSkillRecommendations(userId: string) {
  const skills = await prisma.skill.findMany({
    where: { userId, deletedAt: null, isArchived: false },
    select: { name: true, category: true, confidenceScore: true },
    orderBy: { confidenceScore: "desc" },
  });

  const strongCategories = new Set(
    skills.filter((s) => (s.confidenceScore ?? 0) >= 70).map((s) => s.category)
  );

  const recommendations = {
    nextSkills: [] as string[],
    courses: [] as string[],
    certifications: [] as string[],
    projectIdeas: [] as string[],
    careerPaths: [] as string[],
  };

  if (strongCategories.has("PROGRAMMING") || strongCategories.has("FRAMEWORKS")) {
    recommendations.nextSkills.push("Rust", "WebAssembly", "Edge Computing", "GraphQL Federation");
    recommendations.courses.push("Advanced TypeScript Patterns", "System Design for Senior Engineers");
    recommendations.certifications.push("AWS Solutions Architect", "Google Cloud Professional Developer");
    recommendations.projectIdeas.push("Build a distributed microservices platform", "Create an open-source library");
    recommendations.careerPaths.push("Senior Software Engineer", "Staff Engineer", "Principal Architect");
  }

  if (strongCategories.has("ARTIFICIAL_INTELLIGENCE") || strongCategories.has("MACHINE_LEARNING") || strongCategories.has("DATA_SCIENCE")) {
    recommendations.nextSkills.push("Agentic AI Frameworks", "Multimodal LLMs", "Reinforcement Learning");
    recommendations.courses.push("Advanced Deep Learning", "LLMOps with MLflow");
    recommendations.certifications.push("TensorFlow Developer Certificate", "AWS ML Specialty");
    recommendations.projectIdeas.push("Build an AI-powered research assistant", "Fine-tune an LLM on domain data");
    recommendations.careerPaths.push("ML Engineer", "AI Research Scientist", "Head of AI");
  }

  if (strongCategories.has("DEVOPS") || strongCategories.has("CLOUD")) {
    recommendations.nextSkills.push("Platform Engineering", "eBPF", "Service Mesh", "GitOps");
    recommendations.courses.push("Kubernetes Advanced", "Infrastructure as Code Masterclass");
    recommendations.certifications.push("CKA", "HashiCorp Terraform Associate", "AWS DevOps Professional");
    recommendations.projectIdeas.push("Design a multi-cloud deployment pipeline", "Build a self-healing infrastructure");
    recommendations.careerPaths.push("Platform Engineer", "SRE", "Cloud Architect");
  }

  // Ensure non-empty defaults
  if (recommendations.nextSkills.length === 0) {
    recommendations.nextSkills = ["TypeScript", "Docker", "Python", "PostgreSQL"];
    recommendations.courses = ["Clean Code Architecture", "Data Structures & Algorithms"];
    recommendations.certifications = ["AWS Cloud Practitioner", "GitHub Actions Certification"];
    recommendations.projectIdeas = ["Build a personal portfolio API", "Contribute to open source"];
    recommendations.careerPaths = ["Full Stack Developer", "Backend Engineer", "DevOps Engineer"];
  }

  return {
    recommendations,
    basedOn: skills.slice(0, 5).map((s) => s.name),
    generatedAt: new Date().toISOString(),
  };
}

export async function generateSkillLearningPlan(userId: string) {
  const skills = await prisma.skill.findMany({
    where: { userId, deletedAt: null, isArchived: false },
    select: { name: true, category: true, level: true, confidenceScore: true, verificationStatus: true },
  });

  const weak = skills.filter((s) => (s.confidenceScore ?? 0) < 60);
  const unverified = skills.filter((s) => !["VERIFIED"].includes(s.verificationStatus ?? ""));
  const strongCategories = [...new Set(skills.filter((s) => (s.confidenceScore ?? 0) >= 75).map((s) => s.category))];

  const weeklyPlan = [
    {
      week: 1,
      focus: "Strengthen Weak Skills",
      tasks: weak.slice(0, 3).map((s) => `Practice ${s.name} through hands-on projects`),
      goal: "Boost confidence scores on identified weak skills",
    },
    {
      week: 2,
      focus: "Earn Verification Evidence",
      tasks: unverified.slice(0, 3).map((s) => `Add a certificate or project for ${s.name}`),
      goal: "Achieve verified status on at least 3 skills",
    },
    {
      week: 3,
      focus: "Expand Technology Breadth",
      tasks: ["Explore one emerging technology in your strongest category", "Build a mini-project showcasing it"],
      goal: "Add 2 new skills to your catalog",
    },
    {
      week: 4,
      focus: "Career Positioning",
      tasks: ["Update your resume with new skills", "Publish a project or write a technical article"],
      goal: "Improve Career Readiness score by 10%",
    },
  ];

  return {
    weeklyPlan,
    prioritySkills: weak.slice(0, 5).map((s) => s.name),
    strengthAreas: strongCategories,
    estimatedImprovementDays: 30,
    planSummary: `30-day learning plan targeting ${weak.length} weak skills across ${strongCategories.length} strong categories.`,
  };
}
