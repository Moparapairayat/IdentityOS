"use server";

import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

export async function demoLoginAction() {
  try {
    const demoEmail = "admin@identityos.dev";

    // 1. Find or create demo user
    let user = await prisma.user.findUnique({
      where: { email: demoEmail },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          id: "demo-owner-id-1001",
          name: "IdentityOS Administrator",
          email: demoEmail,
          emailVerified: true,
          image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        },
      });
    }

    // 2. Ensure Identity mapping exists
    const existingIdentity = await prisma.identity.findFirst({
      where: { ownerId: user.id },
    });

    if (!existingIdentity) {
      const anyIdentity = await prisma.identity.findFirst();
      if (anyIdentity) {
        await prisma.identity.update({
          where: { id: anyIdentity.id },
          data: { ownerId: user.id },
        });
      } else {
        await prisma.identity.create({
          data: {
            id: "identityos",
            ownerId: user.id,
          },
        });
      }
    }

    // 3. Ensure OwnerProfile exists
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

    // 4. Ensure sample demo academic records exist for user
    const academicCount = await prisma.academicRecord.count({
      where: { userId: user.id, deletedAt: null },
    });

    if (academicCount === 0) {
      const bscRecord = await prisma.academicRecord.create({
        data: {
          userId: user.id,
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

      const sem1 = await prisma.academicSemester.create({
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
            semesterId: sem1.id,
            courseCode: "CS106B",
            courseName: "Programming Abstractions",
            credit: 4,
            grade: "A",
            gradePoint: 4.0,
          },
          {
            academicRecordId: bscRecord.id,
            semesterId: sem1.id,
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

      await prisma.academicAttachment.create({
        data: {
          academicRecordId: bscRecord.id,
          title: "Stanford B.Sc. Degree Certificate",
          category: "GRADUATION_CERTIFICATE",
          fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          fileName: "stanford-degree-certificate.pdf",
          fileType: "application/pdf",
          fileSize: 1024 * 350,
        },
      });

      const mscRecord = await prisma.academicRecord.create({
        data: {
          userId: user.id,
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

      await prisma.academicTranscript.create({
        data: {
          academicRecordId: mscRecord.id,
          title: "MIT Official M.Sc. Transcript",
          type: "CUMULATIVE",
          cgpa: 4.0,
          totalCredits: 60,
          passedCredits: 60,
          failedCoursesCount: 0,
          currentStatus: "GRADUATED",
          verificationStatus: "VERIFIED",
          verificationId: "MIT-EECS-2024-TRANSCRIPT-VERIFIED",
          issueDate: new Date("2024-06-01"),
        },
      });
    }

    // 5. Create Session in Database
    const sessionToken = `demo_session_${Math.random().toString(36).substring(2)}_${Date.now()}`;
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await prisma.session.create({
      data: {
        id: `sess_${Math.random().toString(36).substring(2)}`,
        userId: user.id,
        token: sessionToken,
        expiresAt,
      },
    });

    // 6. Set Cookies for Better-Auth session lookup
    const cookieStore = await cookies();
    const cookieOptions = {
      path: "/",
      httpOnly: true,
      sameSite: "lax" as const,
      expires: expiresAt,
    };

    cookieStore.set("identityos.session_token", sessionToken, cookieOptions);
    cookieStore.set("identityos_session_token", sessionToken, cookieOptions);
    cookieStore.set("better-auth.session_token", sessionToken, cookieOptions);

    return { success: true };
  } catch (error: any) {
    console.error("Demo Login Error:", error);
    return { success: false, error: error.message || "Failed to log in" };
  }
}
