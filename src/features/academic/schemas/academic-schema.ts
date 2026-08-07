import { z } from "zod";

export const EducationLevelEnum = z.enum([
  "PRIMARY",
  "SECONDARY",
  "SSC",
  "HSC",
  "DIPLOMA",
  "ASSOCIATE_DEGREE",
  "BACHELOR",
  "MASTER",
  "PHD",
  "POST_DOCTORATE",
  "PROFESSIONAL_PROGRAMS",
  "CUSTOM",
]);
export type EducationLevelType = z.infer<typeof EducationLevelEnum>;

export const AcademicStatusEnum = z.enum([
  "ENROLLED",
  "GRADUATED",
  "EXPECTED_GRADUATION",
  "ON_LEAVE",
  "DROPPED",
]);
export type AcademicStatusType = z.infer<typeof AcademicStatusEnum>;

export const VerificationStatusEnum = z.enum([
  "UNVERIFIED",
  "PENDING",
  "VERIFIED",
  "REJECTED",
]);
export type VerificationStatusType = z.infer<typeof VerificationStatusEnum>;

export const VisibilityEnum = z.enum(["PUBLIC", "PRIVATE", "UNLISTED"]);
export type VisibilityType = z.infer<typeof VisibilityEnum>;

export const AttachmentCategoryEnum = z.enum([
  "TRANSCRIPT_PDF",
  "RECOMMENDATION_LETTER",
  "ENROLLMENT_LETTER",
  "GRADUATION_CERTIFICATE",
  "DIPLOMA_CERTIFICATE",
  "OTHER",
]);
export type AttachmentCategoryType = z.infer<typeof AttachmentCategoryEnum>;

export const TranscriptTypeEnum = z.enum([
  "SEMESTER_BASED",
  "YEAR_BASED",
  "CREDIT_BASED",
  "CUMULATIVE",
]);
export type TranscriptTypeType = z.infer<typeof TranscriptTypeEnum>;

export const academicCourseSchema = z.object({
  id: z.string().optional(),
  courseCode: z.string().min(1, "Course code is required"),
  courseName: z.string().min(1, "Course name is required"),
  credit: z.number().min(0, "Credit must be 0 or positive"),
  grade: z.string().min(1, "Grade is required"),
  gradePoint: z.number().min(0).optional().nullable(),
  instructor: z.string().optional().nullable(),
  remarks: z.string().optional().nullable(),
});
export type AcademicCourseValues = z.infer<typeof academicCourseSchema>;

export const academicSemesterSchema = z.object({
  id: z.string().optional(),
  semesterNumber: z.number().int().min(1, "Semester number must be at least 1"),
  semesterName: z.string().min(1, "Semester name is required"),
  academicYear: z.string().min(1, "Academic year is required"),
  credits: z.number().min(0).optional().nullable(),
  cgpa: z.number().min(0).max(10).optional().nullable(),
  resultStatus: z.string().optional().nullable(),
  remarks: z.string().optional().nullable(),
  courses: z.array(academicCourseSchema).optional().default([]),
});
export type AcademicSemesterValues = z.infer<typeof academicSemesterSchema>;

export const academicAttachmentSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "Attachment title is required"),
  category: AttachmentCategoryEnum.default("OTHER"),
  fileUrl: z.string().url("Invalid file URL"),
  fileName: z.string().min(1, "File name is required"),
  fileType: z.string().min(1, "File type is required"),
  fileSize: z.number().int().min(0),
});
export type AcademicAttachmentValues = z.infer<typeof academicAttachmentSchema>;

export const academicTranscriptSchema = z.object({
  id: z.string().optional(),
  academicRecordId: z.string().optional(),
  title: z.string().min(1, "Transcript title is required"),
  type: TranscriptTypeEnum.default("CUMULATIVE"),
  cgpa: z.number().min(0).max(10).optional().nullable(),
  totalCredits: z.number().min(0).optional().nullable(),
  passedCredits: z.number().min(0).optional().nullable(),
  failedCoursesCount: z.number().int().min(0).default(0),
  currentStatus: z.string().optional().nullable(),
  verificationStatus: VerificationStatusEnum.default("UNVERIFIED"),
  verificationId: z.string().optional().nullable(),
  issueDate: z.coerce.date().optional().nullable(),
  isArchived: z.boolean().default(false),
});
export type AcademicTranscriptValues = z.infer<typeof academicTranscriptSchema>;

export const academicRecordSchema = z
  .object({
    institution: z.string().min(2, "Institution name must be at least 2 characters"),
    institutionLogo: z.string().url("Invalid logo URL").or(z.literal("")).optional().nullable(),
    country: z.string().min(2, "Country is required"),
    city: z.string().optional().nullable(),
    educationLevel: EducationLevelEnum,
    program: z.string().min(2, "Program is required"),
    department: z.string().optional().nullable(),
    faculty: z.string().optional().nullable(),
    major: z.string().optional().nullable(),
    minor: z.string().optional().nullable(),
    session: z.string().optional().nullable(),
    startDate: z.coerce.date({ message: "Start date is required" }),
    endDate: z.coerce.date().optional().nullable(),
    currentStatus: AcademicStatusEnum.default("ENROLLED"),
    graduated: z.boolean().default(false),
    expectedGraduation: z.coerce.date().optional().nullable(),
    studentId: z.string().optional().nullable(),
    registrationNumber: z.string().optional().nullable(),
    cgpa: z.number().min(0, "CGPA must be positive").max(10, "CGPA cannot exceed 10").optional().nullable(),
    scale: z.number().min(1).max(10).optional().default(4.0),
    credits: z.number().min(0).optional().nullable(),
    language: z.string().optional().default("English"),
    description: z.string().optional().nullable(),
    achievements: z.array(z.string()).optional().default([]),
    activities: z.array(z.string()).optional().default([]),
    advisor: z.string().optional().nullable(),
    website: z.string().url("Invalid website URL").or(z.literal("")).optional().nullable(),
    issuingAuthority: z.string().optional().nullable(),
    signature: z.string().optional().nullable(),
    verificationStatus: VerificationStatusEnum.default("UNVERIFIED"),
    visibility: VisibilityEnum.default("PUBLIC"),
    tags: z.array(z.string()).optional().default([]),
    notes: z.string().optional().nullable(),
    isArchived: z.boolean().default(false),
    semesters: z.array(academicSemesterSchema).optional().default([]),
    attachments: z.array(academicAttachmentSchema).optional().default([]),
  })
  .refine(
    (data) => {
      if (data.endDate && data.startDate) {
        return new Date(data.endDate).getTime() >= new Date(data.startDate).getTime();
      }
      return true;
    },
    {
      message: "End date cannot be earlier than start date",
      path: ["endDate"],
    }
  );

export type AcademicRecordValues = z.infer<typeof academicRecordSchema>;

export const academicQuerySchema = z.object({
  search: z.string().optional(),
  educationLevel: EducationLevelEnum.optional(),
  institution: z.string().optional(),
  country: z.string().optional(),
  currentStatus: AcademicStatusEnum.optional(),
  graduated: z.boolean().optional(),
  verificationStatus: VerificationStatusEnum.optional(),
  isArchived: z.boolean().optional().default(false),
  sortBy: z.enum(["newest", "oldest", "institution", "educationLevel", "cgpa"]).optional().default("newest"),
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(20),
});

export type AcademicQueryValues = z.infer<typeof academicQuerySchema>;
