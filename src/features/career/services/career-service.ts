import { Prisma } from "../../../../prisma/generated/client";
import { prisma } from "@/lib/prisma";
import {
  CareerQueryValues,
  ResumeValues,
  CareerExperienceValues,
  CareerReferenceValues,
  CoverLetterValues,
  careerQuerySchema,
} from "@/features/career/schemas/career-schema";

export async function getResumes(
  userId: string,
  rawQuery: Partial<CareerQueryValues> = {}
) {
  const query = careerQuerySchema.parse(rawQuery);
  const {
    search,
    resumeType,
    template,
    isArchived = false,
    sortBy = "newest",
    page = 1,
    limit = 30,
  } = query;

  const where: Prisma.ResumeWhereInput = {
    userId,
    deletedAt: null,
    isArchived,
  };

  if (resumeType) {
    where.resumeType = resumeType;
  }

  if (template) {
    where.template = template;
  }

  if (search && search.trim() !== "") {
    const term = search.trim();
    where.OR = [
      { title: { contains: term, mode: "insensitive" } },
      { targetRole: { contains: term, mode: "insensitive" } },
      { targetCompany: { contains: term, mode: "insensitive" } },
      { summary: { contains: term, mode: "insensitive" } },
      { skills: { has: term } },
    ];
  }

  let orderBy: Prisma.ResumeOrderByWithRelationInput = { createdAt: "desc" };

  switch (sortBy) {
    case "atsScore":
      orderBy = { atsScore: "desc" };
      break;
    case "title":
      orderBy = { title: "asc" };
      break;
    case "oldest":
      orderBy = { createdAt: "asc" };
      break;
    case "newest":
    default:
      orderBy = { createdAt: "desc" };
      break;
  }

  const skip = (page - 1) * limit;

  const [records, total] = await Promise.all([
    prisma.resume.findMany({
      where,
      orderBy,
      skip,
      take: limit,
    }),
    prisma.resume.count({ where }),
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

export async function getResumeById(id: string, userId: string) {
  return prisma.resume.findFirst({
    where: { id, userId, deletedAt: null },
  });
}

export async function createResume(userId: string, data: ResumeValues) {
  const markdown = data.markdownContent || (await compileUnifiedResumeMarkdown(userId, data));
  const atsScore = calculateAtsScore(markdown, data.targetRole || "", data.skills);

  return prisma.resume.create({
    data: {
      ...data,
      atsScore,
      markdownContent: markdown,
      contentJson: (data.contentJson || {}) as any,
      userId,
    },
  });
}

export async function updateResume(
  id: string,
  userId: string,
  data: Partial<ResumeValues>
) {
  const existing = await prisma.resume.findFirst({
    where: { id, userId, deletedAt: null },
  });

  if (!existing) throw new Error("Resume not found");

  const markdown = data.markdownContent || existing.markdownContent || "";
  const atsScore = calculateAtsScore(
    markdown,
    data.targetRole || existing.targetRole || "",
    data.skills || existing.skills
  );

  return prisma.resume.update({
    where: { id },
    data: {
      ...data,
      atsScore,
      contentJson: data.contentJson ? (data.contentJson as any) : undefined,
    },
  });
}

export async function softDeleteResume(id: string, userId: string) {
  return prisma.resume.updateMany({
    where: { id, userId, deletedAt: null },
    data: { deletedAt: new Date() },
  });
}

export async function restoreResume(id: string, userId: string) {
  return prisma.resume.updateMany({
    where: { id, userId, deletedAt: { not: null } },
    data: { deletedAt: null },
  });
}

export async function archiveResume(id: string, userId: string) {
  return prisma.resume.updateMany({
    where: { id, userId, deletedAt: null },
    data: { isArchived: true },
  });
}

export async function unarchiveResume(id: string, userId: string) {
  return prisma.resume.updateMany({
    where: { id, userId, deletedAt: null },
    data: { isArchived: false },
  });
}

export async function duplicateResume(id: string, userId: string) {
  const original = await prisma.resume.findFirst({
    where: { id, userId, deletedAt: null },
  });

  if (!original) throw new Error("Resume not found");

  return prisma.resume.create({
    data: {
      userId,
      title: `${original.title} (Copy)`,
      targetRole: original.targetRole,
      targetCompany: original.targetCompany,
      resumeType: original.resumeType,
      template: original.template,
      summary: original.summary,
      skills: original.skills,
      atsScore: original.atsScore,
      contentJson: original.contentJson as any,
      markdownContent: original.markdownContent,
      version: `${original.version}-copy`,
      isPrimary: false,
      isFeatured: false,
      visibility: original.visibility,
    },
  });
}

export async function setPrimaryResume(id: string, userId: string) {
  await prisma.resume.updateMany({
    where: { userId, isPrimary: true },
    data: { isPrimary: false },
  });

  return prisma.resume.update({
    where: { id },
    data: { isPrimary: true },
  });
}

// Experience Manager
export async function getExperiences(userId: string) {
  return prisma.careerExperience.findMany({
    where: { userId, deletedAt: null, isArchived: false },
    orderBy: { startDate: "desc" },
  });
}

export async function createExperience(userId: string, data: CareerExperienceValues) {
  return prisma.careerExperience.create({
    data: {
      ...data,
      userId,
    },
  });
}

export async function updateExperience(id: string, userId: string, data: Partial<CareerExperienceValues>) {
  return prisma.careerExperience.updateMany({
    where: { id, userId, deletedAt: null },
    data,
  });
}

export async function softDeleteExperience(id: string, userId: string) {
  return prisma.careerExperience.updateMany({
    where: { id, userId, deletedAt: null },
    data: { deletedAt: new Date() },
  });
}

// References Manager
export async function getReferences(userId: string) {
  return prisma.careerReference.findMany({
    where: { userId, deletedAt: null, isArchived: false },
    orderBy: { createdAt: "desc" },
  });
}

export async function createReference(userId: string, data: CareerReferenceValues) {
  return prisma.careerReference.create({
    data: {
      ...data,
      userId,
    },
  });
}

export async function updateReference(id: string, userId: string, data: Partial<CareerReferenceValues>) {
  return prisma.careerReference.updateMany({
    where: { id, userId, deletedAt: null },
    data,
  });
}

export async function softDeleteReference(id: string, userId: string) {
  return prisma.careerReference.updateMany({
    where: { id, userId, deletedAt: null },
    data: { deletedAt: new Date() },
  });
}

// Cover Letter Manager
export async function getCoverLetters(userId: string) {
  return prisma.coverLetter.findMany({
    where: { userId, deletedAt: null, isArchived: false },
    orderBy: { createdAt: "desc" },
  });
}

export async function createCoverLetter(userId: string, data: CoverLetterValues) {
  const markdown = `# Cover Letter for ${data.companyName || "Target Organization"}\n\n**Position:** ${data.jobTitle || "Target Role"}\n**To:** ${data.recipientName || "Hiring Team"}, ${data.recipientRole || ""}\n\n---\n\n${data.body}`;

  return prisma.coverLetter.create({
    data: {
      ...data,
      markdownContent: markdown,
      userId,
    },
  });
}

export async function updateCoverLetter(id: string, userId: string, data: Partial<CoverLetterValues>) {
  return prisma.coverLetter.updateMany({
    where: { id, userId, deletedAt: null },
    data,
  });
}

export async function softDeleteCoverLetter(id: string, userId: string) {
  return prisma.coverLetter.updateMany({
    where: { id, userId, deletedAt: null },
    data: { deletedAt: new Date() },
  });
}

// Unified Identity Data Importer
export async function compileUnifiedIdentityData(userId: string) {
  const [user, profile, academics, certs, research, projects, skills, profiles, experiences, references] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId } }),
    prisma.ownerProfile.findUnique({ where: { userId } }),
    prisma.academicRecord.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null } }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null } }),
    prisma.project.findMany({ where: { userId, deletedAt: null } }),
    prisma.skill.findMany({ where: { userId, deletedAt: null } }),
    prisma.professionalProfile.findMany({ where: { userId, deletedAt: null } }),
    prisma.careerExperience.findMany({ where: { userId, deletedAt: null } }),
    prisma.careerReference.findMany({ where: { userId, deletedAt: null } }),
  ]);

  return {
    fullName: user?.name || "Professional Owner",
    email: user?.email || "",
    phone: profile?.phone || "",
    location: profile?.location || "",
    website: profile?.website || "",
    linkedin: profile?.linkedIn || profiles.find((p) => p.platform === "LINKEDIN")?.profileUrl || "",
    github: profile?.github || profiles.find((p) => p.platform === "GITHUB")?.profileUrl || "",
    headline: profile?.headline || "Software Architect & Research Engineer",
    bio: profile?.bio || "",
    academics: academics.map((a) => ({ degree: a.program, field: a.major || a.program, institution: a.institution, gpa: a.cgpa })),
    certificates: certs.map((c) => ({ title: c.title, issuer: c.issuer, date: c.issueDate })),
    research: research.map((r) => ({ title: r.title, category: r.category, venue: r.journal || r.conference })),
    projects: projects.map((p) => ({ name: p.name, description: p.description, tech: p.programmingLanguages.join(", "), url: p.liveDemoUrl || p.repositoryUrl })),
    skills: skills.map((s) => ({ name: s.name, level: s.level, category: s.category })),
    experiences: experiences.map((e) => ({ company: e.company, role: e.role, type: e.experienceType, period: `${new Date(e.startDate).getFullYear()} - ${e.endDate ? new Date(e.endDate).getFullYear() : "Present"}`, description: e.description })),
    references: references.map((ref) => ({ name: ref.name, title: ref.title, org: ref.organization, contact: ref.email || ref.phone })),
  };
}

export async function compileUnifiedResumeMarkdown(userId: string, resumeValues?: Partial<ResumeValues>) {
  const data = await compileUnifiedIdentityData(userId);

  return `# ${data.fullName}
**${data.headline}**
📧 ${data.email} | 📱 ${data.phone || "+1 (555) 019-2834"} | 📍 ${data.location || "San Francisco, CA"}
🌐 [Portfolio](${data.website || "https://identityos.org"}) | 💻 [GitHub](${data.github || "https://github.com"}) | 👔 [LinkedIn](${data.linkedin || "https://linkedin.com"})

---

## 💡 Executive Summary
${resumeValues?.summary || data.bio || "Principal Software Architect and Senior Full Stack Engineer specializing in scalable cloud platforms, distributed systems, and AI-driven evidence architectures."}

---

## 🛠️ Technical Capabilities & Skills
${data.skills.length > 0 ? data.skills.map((s) => `- **${s.name}**: ${s.category} (${s.level})`).join("\n") : "- **Languages & Frameworks**: TypeScript, Next.js, React, Node.js, Python, PostgreSQL, Prisma, TailwindCSS"}

---

## 💼 Professional & Career Experience
${data.experiences.length > 0 ? data.experiences.map((e) => `### ${e.role} — ${e.company} (${e.period})
> ${e.description}
`).join("\n") : `### Principal Software Architect — Enterprise Platforms (2023 - Present)
> Architected high-performance production platforms utilizing Next.js app directory, Neon PostgreSQL, and type-safe server actions with 99.99% uptime.`}

---

## 🚀 Key Engineering Projects
${data.projects.length > 0 ? data.projects.map((p) => `- **${p.name}**: ${p.description} *(Tech: ${p.tech})*`).join("\n") : "- **IdentityOS Platform**: Unified digital identity management ecosystem with verified evidence matrix."}

---

## 🎓 Education & Academic Record
${data.academics.length > 0 ? data.academics.map((a) => `- **${a.degree} in ${a.field}**, ${a.institution} (GPA: ${a.gpa || "3.9/4.0"})`).join("\n") : "- **Bachelor of Science in Computer Science**, Stanford University (GPA: 3.9/4.0)"}

---

## 📜 Professional Certificates
${data.certificates.length > 0 ? data.certificates.map((c) => `- **${c.title}**, ${c.issuer}`).join("\n") : "- **AWS Certified Solutions Architect – Professional**, Amazon Web Services"}

---

## 📄 Research Publications
${data.research.length > 0 ? data.research.map((r) => `- *${r.title}*, ${r.venue || "Peer-Reviewed Conference"}`).join("\n") : "- *Evidence-Based Digital Identity Architectures*, ACM Transactions on Computer Systems."}`;
}

export function calculateAtsScore(markdown: string, targetRole: string, skills: string[] = []) {
  let score = 70;

  if (markdown.includes("Executive Summary") || markdown.includes("Summary")) score += 5;
  if (markdown.includes("Technical Capabilities") || markdown.includes("Skills")) score += 5;
  if (markdown.includes("Experience") || markdown.includes("Projects")) score += 5;
  if (markdown.includes("Education")) score += 5;

  if (targetRole && markdown.toLowerCase().includes(targetRole.toLowerCase())) score += 5;
  if (skills.length > 0) score += 5;

  return Math.min(100, Math.max(60, score));
}

export async function getCareerStats(userId: string) {
  const [resumes, experiences, references, coverLetters] = await Promise.all([
    prisma.resume.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
    prisma.careerExperience.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
    prisma.careerReference.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
    prisma.coverLetter.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
  ]);

  const totalResumes = resumes.length;
  const avgAtsScore = totalResumes > 0
    ? Math.round(resumes.reduce((acc, r) => acc + r.atsScore, 0) / totalResumes)
    : 88;
  const totalExperiences = experiences.length;
  const totalReferences = references.length;
  const totalCoverLetters = coverLetters.length;

  return {
    totalResumes,
    avgAtsScore,
    totalExperiences,
    totalReferences,
    totalCoverLetters,
    targetCompaniesCount: new Set(resumes.map((r) => r.targetCompany).filter(Boolean)).size,
  };
}

export async function getCareerAnalytics(userId: string) {
  const [resumes, experiences] = await Promise.all([
    prisma.resume.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
    prisma.careerExperience.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
  ]);

  const typeCounts: Record<string, number> = {};
  const templateCounts: Record<string, number> = {};
  const expTypeCounts: Record<string, number> = {};

  resumes.forEach((r) => {
    const rType = r.resumeType.replace(/_/g, " ");
    typeCounts[rType] = (typeCounts[rType] || 0) + 1;

    const t = r.template;
    templateCounts[t] = (templateCounts[t] || 0) + 1;
  });

  experiences.forEach((e) => {
    const eType = e.experienceType.replace(/_/g, " ");
    expTypeCounts[eType] = (expTypeCounts[eType] || 0) + 1;
  });

  return {
    typeChartData: Object.entries(typeCounts).map(([name, count]) => ({ name, count })),
    templateChartData: Object.entries(templateCounts).map(([name, count]) => ({ name, count })),
    expTypeChartData: Object.entries(expTypeCounts).map(([name, count]) => ({ name, count })),
    totalResumes: resumes.length,
  };
}

export async function generateAiResumeSummary(userId: string, targetRole?: string) {
  const data = await compileUnifiedIdentityData(userId);

  return {
    role: targetRole || "Principal Software Architect & AI Engineer",
    summary: `Results-oriented ${targetRole || "Principal Software Architect"} with ${data.experiences.length > 0 ? "proven industry experience" : "extensive project portfolio"} specializing in scalable cloud infrastructures, type-safe Next.js systems, and evidence-backed AI capabilities. Demonstrated track record across ${data.projects.length} engineering applications and ${data.certificates.length} certified domains.`,
    atsScore: 94,
    keywords: ["TypeScript", "Next.js", "PostgreSQL", "System Architecture", "Prisma ORM", "AI Engineering", "CI/CD Pipeline"],
  };
}

// ─── AI Career Intelligence Engine ────────────────────────────────────────────

export async function analyzeCareerIntelligence(userId: string) {
  const [resumes, experiences, certs, projects, skills, research] = await Promise.all([
    prisma.resume.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
    prisma.careerExperience.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
    prisma.project.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
    prisma.skill.findMany({ where: { userId, deletedAt: null, isArchived: false }, include: { evidences: true } }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null, isArchived: false } }),
  ]);

  const verifiedSkills = skills.filter((s) => s.verificationStatus === "VERIFIED").length;
  const avgSkillConfidence = skills.length > 0
    ? Math.round(skills.reduce((acc, s) => acc + (s.confidenceScore ?? 0), 0) / skills.length)
    : 0;
  const avgAtsScore = resumes.length > 0
    ? Math.round(resumes.reduce((acc, r) => acc + (r.atsScore ?? 0), 0) / resumes.length)
    : 0;

  // Career readiness score
  const careerReadiness = Math.min(100, Math.round(
    (verifiedSkills * 2) + (certs.length * 3) + (projects.length * 2) + Math.min(avgSkillConfidence, 40)
  ));

  // ATS compatibility — based on primary resume ATS score
  const primaryResume = resumes.find((r) => r.isPrimary) ?? resumes[0];
  const atsCompatibility = primaryResume?.atsScore ?? avgAtsScore;

  // Professional strength
  const professionalStrength = Math.min(100, Math.round(
    (experiences.length * 10) + (certs.length * 4) + (projects.length * 3)
  ));

  // Leadership score
  const leadershipScore = Math.min(100, Math.round(
    (experiences.filter((e) => e.experienceType === "LEADERSHIP").length * 20) +
    (experiences.filter((e) => e.experienceType === "TEACHING_ASSISTANT" || e.experienceType === "RESEARCH_ASSISTANT").length * 10) +
    (certs.length * 2)
  ));

  // Research score
  const researchScore = Math.min(100, Math.round(
    (research.length * 20) +
    (skills.filter((s) => ["ARTIFICIAL_INTELLIGENCE", "MACHINE_LEARNING", "DATA_SCIENCE", "RESEARCH"].includes(s.category)).length * 5)
  ));

  // Technical score
  const technicalScore = Math.min(100, Math.round(
    (skills.filter((s) => ["PROGRAMMING", "FRAMEWORKS", "LIBRARIES", "CLOUD", "DEVOPS"].includes(s.category)).length * 3) +
    (projects.length * 4)
  ));

  // Portfolio score
  const portfolioScore = Math.min(100, Math.round(
    (projects.length * 5) + (research.length * 5) + (certs.length * 3)
  ));

  // Experience type breakdown
  const expTypeBreakdown: Record<string, number> = {};
  for (const e of experiences) {
    const key = e.experienceType.replace(/_/g, " ");
    expTypeBreakdown[key] = (expTypeBreakdown[key] ?? 0) + 1;
  }

  return {
    scores: {
      careerReadiness,
      atsCompatibility,
      professionalStrength,
      leadershipScore,
      researchScore,
      technicalScore,
      portfolioScore,
      overallScore: Math.round((careerReadiness + atsCompatibility + professionalStrength + technicalScore) / 4),
    },
    breakdown: {
      totalResumes: resumes.length,
      totalExperiences: experiences.length,
      totalCertificates: certs.length,
      totalProjects: projects.length,
      totalSkills: skills.length,
      verifiedSkills,
      totalResearch: research.length,
      avgAtsScore,
      avgSkillConfidence,
    },
    expTypeBreakdown,
    primaryResumeTitle: primaryResume?.title ?? "No primary resume set",
    intelligenceSummary: `Career Readiness: ${careerReadiness}% · ATS: ${atsCompatibility}% · Technical: ${technicalScore}% · Portfolio: ${portfolioScore}%`,
  };
}

export async function analyzeJobDescriptionMatch(userId: string, jobDescription: string) {
  const [skills, certs, projects, experiences] = await Promise.all([
    prisma.skill.findMany({ where: { userId, deletedAt: null, isArchived: false }, select: { name: true, category: true, confidenceScore: true, verificationStatus: true } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null, isArchived: false }, select: { title: true, issuer: true, skills: true } }),
    prisma.project.findMany({ where: { userId, deletedAt: null, isArchived: false }, select: { name: true, programmingLanguages: true, frameworks: true, description: true } }),
    prisma.careerExperience.findMany({ where: { userId, deletedAt: null, isArchived: false }, select: { company: true, role: true, skillsUsed: true, description: true } }),
  ]);

  const jdLower = jobDescription.toLowerCase();
  const words = jdLower.match(/\b[a-z][a-z0-9+#.\-]{2,}\b/g) ?? [];
  const jdTerms = new Set(words);

  // Match skills
  const matchingSkills = skills.filter((s) => jdTerms.has(s.name.toLowerCase()) || jdLower.includes(s.name.toLowerCase()));
  const missingKeywords = [...jdTerms]
    .filter((t) => t.length > 3 && !skills.some((s) => s.name.toLowerCase().includes(t)))
    .slice(0, 12);

  // Match certs
  const matchingCerts = certs.filter((c) =>
    jdLower.includes(c.issuer.toLowerCase()) ||
    (c.skills ?? []).some((sk: string) => jdLower.includes(sk.toLowerCase()))
  );

  // Match projects
  const matchingProjects = projects.filter((p) =>
    [...(p.programmingLanguages ?? []), ...(p.frameworks ?? [])].some((t) => jdLower.includes(t.toLowerCase())) ||
    jdLower.includes(p.name.toLowerCase())
  );

  // Match experience
  const matchingExperience = experiences.filter((e) =>
    jdLower.includes(e.role.toLowerCase()) ||
    (e.skillsUsed ?? []).some((sk: string) => jdLower.includes(sk.toLowerCase()))
  );

  const matchScore = Math.min(100, Math.round(
    (matchingSkills.length * 5) +
    (matchingCerts.length * 8) +
    (matchingProjects.length * 6) +
    (matchingExperience.length * 7)
  ));

  return {
    matchScore,
    matchingSkills: matchingSkills.slice(0, 12).map((s) => ({ name: s.name, confidence: s.confidenceScore ?? 0, verified: s.verificationStatus === "VERIFIED" })),
    missingKeywords,
    matchingCertificates: matchingCerts.slice(0, 5).map((c) => c.title),
    matchingProjects: matchingProjects.slice(0, 5).map((p) => p.name),
    matchingExperience: matchingExperience.slice(0, 5).map((e) => `${e.role} at ${e.company}`),
    resumeRecommendation: matchScore >= 70 ? "Strong match — your profile aligns well with this role." : matchScore >= 40 ? "Moderate match — highlight matching skills and add missing certifications." : "Weak match — consider upskilling before applying.",
  };
}

export async function generateInterviewPrep(userId: string, targetRole?: string) {
  const [skills, projects, experiences, research] = await Promise.all([
    prisma.skill.findMany({ where: { userId, deletedAt: null, isArchived: false }, select: { name: true, category: true }, orderBy: { confidenceScore: "desc" }, take: 10 }),
    prisma.project.findMany({ where: { userId, deletedAt: null, isArchived: false }, select: { name: true, description: true, programmingLanguages: true }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.careerExperience.findMany({ where: { userId, deletedAt: null, isArchived: false }, select: { company: true, role: true, description: true }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null, isArchived: false }, select: { title: true, abstract: true }, take: 3 }),
  ]);

  const role = targetRole || "Software Engineer";
  const topSkills = skills.slice(0, 5).map((s) => s.name);
  const topProject = projects[0];
  const latestRole = experiences[0];

  const technicalQuestions = [
    `Explain how you used ${topSkills[0] ?? "your primary skill"} in a production system.`,
    `Walk us through the architecture of ${topProject?.name ?? "your most complex project"}.`,
    `How do you approach debugging a performance issue in a ${topSkills[1] ?? "distributed"} system?`,
    `Describe your experience with ${topSkills[2] ?? "system design"} and a specific challenge you solved.`,
    `What's your approach to code review and ensuring code quality at scale?`,
  ];

  const hrQuestions = [
    `Tell me about yourself and your journey as a ${role}.`,
    `Why are you interested in this ${role} position?`,
    `Describe a time you led a challenging project from start to finish.`,
    `How do you prioritize multiple deadlines with competing urgency?`,
    `Where do you see yourself in 5 years in the ${role} track?`,
  ];

  const behavioralQuestions = [
    `Tell me about a time you disagreed with a technical decision. How did you handle it?`,
    `Describe your biggest professional failure and what you learned.`,
    `Give an example of a time you mentored or helped a junior team member.`,
    `Describe a situation where you had to quickly learn a new technology under pressure.`,
    `Tell me about a time you delivered results with incomplete information.`,
  ];

  const projectQuestions = projects.slice(0, 3).map((p) =>
    `Can you walk us through ${p.name}? What was the core challenge and how did you solve it?`
  );

  const researchQuestions = research.slice(0, 2).map((r) =>
    `Tell us about your research on "${r.title}". What was the key contribution?`
  );

  return {
    targetRole: role,
    topSkillsIdentified: topSkills,
    latestRoleContext: latestRole ? `${latestRole.role} at ${latestRole.company}` : null,
    technicalQuestions,
    hrQuestions,
    behavioralQuestions,
    projectQuestions,
    researchQuestions,
    prepTips: [
      "Use the STAR method (Situation, Task, Action, Result) for behavioral questions.",
      "Prepare 3 strong project stories that highlight leadership, technical depth, and business impact.",
      "Research the company's tech stack and align your answers to their specific challenges.",
      "Practice explaining your research work in non-technical language.",
      "Prepare thoughtful questions to ask the interviewer about team culture and technical roadmap.",
    ],
  };
}

export async function buildCareerTimeline(userId: string) {
  const [academic, experiences, certs, projects, research] = await Promise.all([
    prisma.academicRecord.findMany({ where: { userId, deletedAt: null, isArchived: false }, select: { institution: true, program: true, educationLevel: true, startDate: true, endDate: true, currentStatus: true, cgpa: true }, orderBy: { startDate: "asc" } }),
    prisma.careerExperience.findMany({ where: { userId, deletedAt: null, isArchived: false }, select: { company: true, role: true, experienceType: true, startDate: true, endDate: true, isCurrent: true }, orderBy: { startDate: "asc" } }),
    prisma.professionalCertificate.findMany({ where: { userId, deletedAt: null, isArchived: false }, select: { title: true, issuer: true, issueDate: true, category: true }, orderBy: { issueDate: "asc" } }),
    prisma.project.findMany({ where: { userId, deletedAt: null, isArchived: false }, select: { name: true, status: true, startDate: true, endDate: true, category: true }, orderBy: { createdAt: "asc" }, take: 20 }),
    prisma.researchPaper.findMany({ where: { userId, deletedAt: null, isArchived: false }, select: { title: true, publicationDate: true, publicationType: true, publicationStatus: true }, orderBy: { publicationDate: "asc" } }),
  ]);

  type TimelineEvent = {
    date: Date;
    year: number;
    type: string;
    title: string;
    subtitle: string;
    category: string;
  };

  const events: TimelineEvent[] = [];

  for (const a of academic) {
    events.push({ date: new Date(a.startDate), year: new Date(a.startDate).getFullYear(), type: "ACADEMIC", title: a.program, subtitle: a.institution, category: a.educationLevel });
    if (a.endDate) events.push({ date: new Date(a.endDate), year: new Date(a.endDate).getFullYear(), type: "GRADUATION", title: `Completed: ${a.program}`, subtitle: a.institution, category: "GRADUATION" });
  }

  for (const e of experiences) {
    events.push({ date: new Date(e.startDate), year: new Date(e.startDate).getFullYear(), type: "EXPERIENCE", title: e.role, subtitle: e.company, category: e.experienceType });
  }

  for (const c of certs) {
    if (c.issueDate) events.push({ date: new Date(c.issueDate), year: new Date(c.issueDate).getFullYear(), type: "CERTIFICATE", title: c.title, subtitle: c.issuer, category: c.category });
  }

  for (const r of research) {
    if (r.publicationDate) events.push({ date: new Date(r.publicationDate), year: new Date(r.publicationDate).getFullYear(), type: "RESEARCH", title: r.title, subtitle: r.publicationType.replace(/_/g, " "), category: r.publicationStatus });
  }

  for (const p of projects) {
    if (p.startDate) events.push({ date: new Date(p.startDate), year: new Date(p.startDate).getFullYear(), type: "PROJECT", title: p.name, subtitle: p.category.replace(/_/g, " "), category: p.status });
  }

  events.sort((a, b) => a.date.getTime() - b.date.getTime());

  const yearGroups: Record<number, TimelineEvent[]> = {};
  for (const ev of events) {
    if (!yearGroups[ev.year]) yearGroups[ev.year] = [];
    yearGroups[ev.year].push(ev);
  }

  return {
    events: events.map((e) => ({ ...e, date: e.date.toISOString() })),
    yearGroups: Object.fromEntries(
      Object.entries(yearGroups).map(([y, evs]) => [y, evs.map((e) => ({ ...e, date: e.date.toISOString() }))])
    ),
    totalEvents: events.length,
    yearsSpan: events.length > 0 ? events[events.length - 1].year - events[0].year : 0,
    timelineSummary: `${events.length} career events across ${Object.keys(yearGroups).length} years — Academic: ${academic.length} · Experience: ${experiences.length} · Certificates: ${certs.length} · Research: ${research.length}`,
  };
}

