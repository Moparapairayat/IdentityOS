import { PrismaClient } from "./generated/client";
import { scryptSync, randomBytes } from "crypto";

const prisma = new PrismaClient();

// Better-Auth compatible password hashing (scrypt)
function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hashedPassword = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hashedPassword}`;
}

async function main() {
  console.log("Seeding IdentityOS database...");

  const demoUserId = "demo-owner-id-1001";
  const demoEmail = "admin@identityos.dev";
  const demoPassword = "DemoPassword123!";

  // 1. Create or update User
  const user = await prisma.user.upsert({
    where: { email: demoEmail },
    update: {},
    create: {
      id: demoUserId,
      name: "IdentityOS Administrator",
      email: demoEmail,
      emailVerified: true,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    },
  });

  // 2. Create Identity mapping
  await prisma.identity.upsert({
    where: { ownerId: user.id },
    update: {},
    create: {
      id: "identityos",
      ownerId: user.id,
    },
  });

  // 3. Create Owner Profile
  await prisma.ownerProfile.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      handle: "admin",
      headline: "Lead System Architect & Academic Scholar",
      location: "San Francisco, CA",
      bio: "Managing lifetime academic qualifications, publications, and identity credentials.",
      isPublic: true,
      languages: ["English", "Bengali"],
    },
  });

  // 4. Create Account credentials for Better-Auth
  const hashedPassword = hashPassword(demoPassword);

  await prisma.account.upsert({
    where: { id: "demo-account-credentials-id" },
    update: {
      password: hashedPassword,
    },
    create: {
      id: "demo-account-credentials-id",
      userId: user.id,
      accountId: user.id,
      providerId: "credential",
      password: hashedPassword,
    },
  });

  // 4.5. Create Sample & Preset Organizations for Demo User
  console.log("Ensuring sample and preset organizations for demo user...");
  const presets = [
    { name: "Google", category: "CERTIFICATION_BODY" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg", websiteUrl: "https://google.com" },
    { name: "Microsoft", category: "CERTIFICATION_BODY" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg", websiteUrl: "https://microsoft.com" },
    { name: "AWS", category: "CERTIFICATION_BODY" as const, code: "AWS", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg", websiteUrl: "https://aws.amazon.com" },
    { name: "Amazon Web Services (AWS)", category: "CERTIFICATION_BODY" as const, code: "AWS", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg", websiteUrl: "https://aws.amazon.com" },
    { name: "Cisco", category: "CERTIFICATION_BODY" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg", websiteUrl: "https://cisco.com" },
    { name: "IBM", category: "CERTIFICATION_BODY" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg", websiteUrl: "https://ibm.com" },
    { name: "Oracle", category: "CERTIFICATION_BODY" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg", websiteUrl: "https://oracle.com" },
    { name: "Meta", category: "CERTIFICATION_BODY" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg", websiteUrl: "https://meta.com" },
    { name: "Coursera", category: "ONLINE_PLATFORM" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg", websiteUrl: "https://coursera.org" },
    { name: "edX", category: "ONLINE_PLATFORM" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8f/EdX_logo.svg", websiteUrl: "https://edx.org" },
    { name: "Udemy", category: "ONLINE_PLATFORM" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Udemy_logo.svg", websiteUrl: "https://udemy.com" },
    { name: "DataCamp", category: "ONLINE_PLATFORM" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0e/DataCamp_logo.svg", websiteUrl: "https://datacamp.com" },
    { name: "LinkedIn Learning", category: "ONLINE_PLATFORM" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png", websiteUrl: "https://linkedin.com/learning" },
    { name: "Codecademy", category: "ONLINE_PLATFORM" as const, logoUrl: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Codecademy.svg", websiteUrl: "https://codecademy.com" },
    { name: "BUET", category: "UNIVERSITY_COLLEGE" as const, code: "BUET", logoUrl: "https://upload.wikimedia.org/wikipedia/en/9/9f/BUET_LOGO.svg", websiteUrl: "https://buet.ac.bd", country: "Bangladesh" },
    { name: "Daffodil International University", category: "UNIVERSITY_COLLEGE" as const, code: "DIU", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Daffodil_International_University_Logo.svg", websiteUrl: "https://daffodilvarsity.edu.bd", country: "Bangladesh" },
    { name: "University of Dhaka", category: "UNIVERSITY_COLLEGE" as const, code: "DU", logoUrl: "https://upload.wikimedia.org/wikipedia/en/b/b2/University_of_Dhaka_logo.svg", websiteUrl: "https://du.ac.bd", country: "Bangladesh" },
    { name: "North South University", category: "UNIVERSITY_COLLEGE" as const, code: "NSU", logoUrl: "https://upload.wikimedia.org/wikipedia/en/d/d7/North_South_University_Monogram.svg", websiteUrl: "https://northsouth.edu", country: "Bangladesh" },
    { name: "BRAC University", category: "UNIVERSITY_COLLEGE" as const, code: "BRACU", logoUrl: "https://upload.wikimedia.org/wikipedia/en/2/23/BRAC_University_logo.svg", websiteUrl: "https://bracu.ac.bd", country: "Bangladesh" },
    { name: "Stanford University", category: "UNIVERSITY_COLLEGE" as const, code: "STANFORD", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Seal_of_Leland_Stanford_Junior_University.svg", websiteUrl: "https://stanford.edu", country: "United States" },
    { name: "Massachusetts Institute of Technology (MIT)", category: "UNIVERSITY_COLLEGE" as const, code: "MIT", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg", websiteUrl: "https://mit.edu", country: "United States" },
    { name: "Harvard University", category: "UNIVERSITY_COLLEGE" as const, code: "HARVARD", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/70/Harvard_University_logo.svg", websiteUrl: "https://harvard.edu", country: "United States" },
    { name: "University of Oxford", category: "UNIVERSITY_COLLEGE" as const, code: "OXFORD", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Oxford-University-Circlet.svg", websiteUrl: "https://ox.ac.uk", country: "United Kingdom" },
  ];

  for (const item of presets) {
    const existing = await prisma.organization.findFirst({
      where: {
        userId: user.id,
        name: { equals: item.name.trim(), mode: "insensitive" },
      },
    });
    if (!existing) {
      await prisma.organization.create({
        data: {
          userId: user.id,
          name: item.name,
          category: item.category,
          code: (item as any).code || null,
          logoUrl: item.logoUrl,
          websiteUrl: item.websiteUrl,
          country: (item as any).country || null,
          isVerified: true,
        },
      });
    }
  }

  const stanfordOrg = await prisma.organization.findFirst({
    where: { userId: user.id, name: { equals: "Stanford University", mode: "insensitive" } },
  });
  const mitOrg = await prisma.organization.findFirst({
    where: { userId: user.id, name: { equals: "Massachusetts Institute of Technology (MIT)", mode: "insensitive" } },
  });
  const awsOrg = await prisma.organization.findFirst({
    where: { userId: user.id, name: { equals: "AWS", mode: "insensitive" } },
  });

  // 5. Create Sample Academic Records for Demo
  const existingAcademicCount = await prisma.academicRecord.count({
    where: { userId: user.id },
  });

  if (existingAcademicCount === 0) {
    console.log("Adding sample academic qualifications for demo user...");

    const bscRecord = await prisma.academicRecord.create({
      data: {
        userId: user.id,
        organizationId: stanfordOrg?.id,
        institution: "Stanford University",
        institutionLogo: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=120&auto=format&fit=crop&q=80",
        country: "United States",
        city: "Stanford, CA",
        educationLevel: "BACHELOR",
        program: "Bachelor of Science in Computer Science",
        department: "Computer Science",
        faculty: "School of Engineering",
        major: "Artificial Intelligence",
        minor: "Mathematics",
        session: "2018-2022",
        startDate: new Date("2018-09-01"),
        endDate: new Date("2022-06-15"),
        currentStatus: "GRADUATED",
        graduated: true,
        cgpa: 3.92,
        scale: 4.0,
        credits: 120,
        studentId: "SU-2018-8812",
        verificationStatus: "VERIFIED",
        visibility: "PUBLIC",
        tags: ["Computer Science", "AI", "Honors"],
        description: "Graduated with Highest Distinction. Specializing in Deep Learning and Distributed Systems.",
      },
    });

    const semester1 = await prisma.academicSemester.create({
      data: {
        academicRecordId: bscRecord.id,
        semesterNumber: 1,
        semesterName: "Fall Semester 2018",
        academicYear: "2018",
        credits: 15,
        cgpa: 3.9,
      },
    });

    await prisma.academicCourse.createMany({
      data: [
        {
          academicRecordId: bscRecord.id,
          semesterId: semester1.id,
          courseCode: "CS106B",
          courseName: "Programming Abstractions",
          credit: 4,
          grade: "A",
          gradePoint: 4.0,
        },
        {
          academicRecordId: bscRecord.id,
          semesterId: semester1.id,
          courseCode: "MATH51",
          courseName: "Linear Algebra & Multivariable Calculus",
          credit: 5,
          grade: "A",
          gradePoint: 4.0,
        },
      ],
    });

    await prisma.academicTranscript.create({
      data: {
        academicRecordId: bscRecord.id,
        title: "Official Cumulative B.Sc. Transcript",
        type: "CUMULATIVE",
        cgpa: 3.92,
        totalCredits: 120,
        passedCredits: 120,
        failedCoursesCount: 0,
        currentStatus: "GRADUATED",
        verificationStatus: "VERIFIED",
        verificationId: "STANFORD-CS-2022-TRANSCRIPT-VERIFIED",
        issueDate: new Date("2022-06-20"),
      },
    });

    // M.Sc. MIT
    const mscRecord = await prisma.academicRecord.create({
      data: {
        userId: user.id,
        organizationId: mitOrg?.id,
        institution: "Massachusetts Institute of Technology (MIT)",
        institutionLogo: "https://images.unsplash.com/photo-1562774053-701939374585?w=120&auto=format&fit=crop&q=80",
        country: "United States",
        city: "Cambridge, MA",
        educationLevel: "MASTER",
        program: "Master of Science in Artificial Intelligence",
        department: "EECS",
        faculty: "School of Engineering",
        major: "Machine Learning & Neural Architectures",
        session: "2022-2024",
        startDate: new Date("2022-09-01"),
        endDate: new Date("2024-05-30"),
        currentStatus: "GRADUATED",
        graduated: true,
        cgpa: 4.0,
        scale: 4.0,
        credits: 60,
        studentId: "MIT-90821",
        verificationStatus: "VERIFIED",
        visibility: "PUBLIC",
        tags: ["MIT", "AI", "Master"],
        description: "Thesis: Generative Neural Reasoning Frameworks for Autonomous Agents.",
      },
    });
  }

  // 6. Create Sample Professional Certificates
  const existingCertCount = await prisma.professionalCertificate.count({
    where: { userId: user.id },
  });

  if (existingCertCount === 0) {
    await prisma.professionalCertificate.createMany({
      data: [
        {
          userId: user.id,
          organizationId: awsOrg?.id,
          title: "AWS Certified Solutions Architect – Associate",
          credentialId: "AWS-SAA-90182",
          certificateNumber: "CERT-AWS-2023-99",
          issuer: "AWS",
          issuerLogo: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=120&auto=format&fit=crop&q=80",
          issueDate: new Date("2023-04-15"),
          expiryDate: new Date("2026-04-15"),
          noExpiration: false,
          category: "PROFESSIONAL",
          level: "ADVANCED",
          skills: ["AWS", "Cloud Architecture", "Serverless", "IAM", "S3", "Lambda"],
          description: "Validates technical expertise in designing resilient, high-performing architectures on AWS.",
          verificationUrl: "https://aws.amazon.com/verification",
          verificationId: "CERT-VERIFIED-AWS-90182",
          verificationStatus: "VERIFIED",
          visibility: "PUBLIC",
          status: "ACTIVE",
        },
      ],
    });
  }

  // 6.5. Sync any existing unlinked academic/certificate records to organizations
  const unlinkedCerts = await prisma.professionalCertificate.findMany({
    where: { userId: user.id, organizationId: null },
  });
  for (const cert of unlinkedCerts) {
    if (cert.issuer) {
      const match = await prisma.organization.findFirst({
        where: { userId: user.id, name: { equals: cert.issuer.trim(), mode: "insensitive" } },
      });
      if (match) {
        await prisma.professionalCertificate.update({
          where: { id: cert.id },
          data: { organizationId: match.id },
        });
      }
    }
  }

  const unlinkedAcademics = await prisma.academicRecord.findMany({
    where: { userId: user.id, organizationId: null },
  });
  for (const acad of unlinkedAcademics) {
    if (acad.institution) {
      const match = await prisma.organization.findFirst({
        where: { userId: user.id, name: { equals: acad.institution.trim(), mode: "insensitive" } },
      });
      if (match) {
        await prisma.academicRecord.update({
          where: { id: acad.id },
          data: { organizationId: match.id },
        });
      }
    }
  }

  // 7. Create Sample Research Papers
  const existingPaperCount = await prisma.researchPaper.count({
    where: { userId: user.id },
  });

  if (existingPaperCount === 0) {
    console.log("Adding sample research papers for demo user...");

    await prisma.researchPaper.createMany({
      data: [
        {
          userId: user.id,
          title: "Generative Agent Architectures for Autonomous Decision Systems",
          subtitle: "Scaling Multi-Modal Neural Reasoning in Dynamic Environments",
          abstract: "We introduce a novel generative agent architecture that combines neural attention mechanisms with symbolic reasoning primitives. Our evaluation demonstrates a 42% improvement in multi-step task execution accuracy while reducing latency.",
          keywords: ["Generative AI", "Autonomous Agents", "Multi-Agent Systems", "Neural Reasoning"],
          category: "ARTIFICIAL_INTELLIGENCE",
          researchArea: "Autonomous AI Systems",
          publicationType: "JOURNAL_PUBLICATION",
          publicationStatus: "PUBLISHED",
          publicationDate: new Date("2024-03-15"),
          journal: "Nature Machine Intelligence",
          publisher: "Springer Nature",
          volume: "6",
          issue: "3",
          pages: "210-224",
          doi: "10.1038/s42256-024-00812-w",
          pdfUrl: "https://arxiv.org/pdf/2403.00000.pdf",
          sourceCodeUrl: "https://github.com/identityos/generative-agent-framework",
          datasetUrl: "https://zenodo.org/record/890123",
          citationCount: 48,
          authors: [
            { name: "IdentityOS Administrator", affiliation: "MIT EECS", email: "admin@identityos.dev", isCorresponding: true, authorOrder: 1 },
            { name: "Dr. Elena Rostova", affiliation: "Stanford AI Lab", isCorresponding: false, authorOrder: 2 },
          ],
          verificationStatus: "VERIFIED",
          visibility: "PUBLIC",
        },
        {
          userId: user.id,
          title: "Transformers as Efficient Symbolic Solvers in Complex Domains",
          subtitle: "Empirical Studies on Context Window Scaling and Logic Verification",
          abstract: "In this paper, we investigate the mathematical boundary of transformer architectures when deployed on exact constraint satisfaction problems. We present empirical benchmarks across 10,000 synthetic test cases.",
          keywords: ["Transformers", "Constraint Satisfaction", "Symbolic Solvers", "Deep Learning"],
          category: "MACHINE_LEARNING",
          researchArea: "Deep Learning Foundations",
          publicationType: "CONFERENCE_PUBLICATION",
          publicationStatus: "PUBLISHED",
          publicationDate: new Date("2023-12-05"),
          conference: "NeurIPS 2023 (Thirty-seventh Conference on Neural Information Processing Systems)",
          publisher: "Neural Information Processing Systems Foundation",
          doi: "10.48550/arXiv.2312.00000",
          pdfUrl: "https://arxiv.org/pdf/2312.00000.pdf",
          sourceCodeUrl: "https://github.com/identityos/transformer-solvers",
          citationCount: 92,
          authors: [
            { name: "IdentityOS Administrator", affiliation: "Stanford University", isCorresponding: true, authorOrder: 1 },
            { name: "Prof. Marcus Vance", affiliation: "MIT EECS", isCorresponding: false, authorOrder: 2 },
          ],
          verificationStatus: "VERIFIED",
          visibility: "PUBLIC",
        },
      ],
    });

    console.log("Sample research papers seeded successfully!");
  }

  console.log("\n==========================================");
  console.log("IdentityOS Demo Credentials:");
  console.log(`Email: ${demoEmail}`);
  console.log(`Password: ${demoPassword}`);
  console.log("==========================================\n");
}

main()
  .catch((e) => {
    console.error("Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
