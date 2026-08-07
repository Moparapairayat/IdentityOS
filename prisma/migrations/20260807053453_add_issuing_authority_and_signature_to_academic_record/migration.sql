-- CreateEnum
CREATE TYPE "EducationLevel" AS ENUM ('PRIMARY', 'SECONDARY', 'SSC', 'HSC', 'DIPLOMA', 'ASSOCIATE_DEGREE', 'BACHELOR', 'MASTER', 'PHD', 'POST_DOCTORATE', 'PROFESSIONAL_PROGRAMS', 'CUSTOM');

-- CreateEnum
CREATE TYPE "AcademicStatus" AS ENUM ('ENROLLED', 'GRADUATED', 'EXPECTED_GRADUATION', 'ON_LEAVE', 'DROPPED');

-- CreateEnum
CREATE TYPE "VerificationStatus" AS ENUM ('UNVERIFIED', 'PENDING', 'VERIFIED', 'REJECTED');

-- CreateEnum
CREATE TYPE "AttachmentCategory" AS ENUM ('TRANSCRIPT_PDF', 'RECOMMENDATION_LETTER', 'ENROLLMENT_LETTER', 'GRADUATION_CERTIFICATE', 'DIPLOMA_CERTIFICATE', 'OTHER');

-- CreateEnum
CREATE TYPE "Visibility" AS ENUM ('PUBLIC', 'PRIVATE', 'UNLISTED');

-- CreateEnum
CREATE TYPE "TranscriptType" AS ENUM ('SEMESTER_BASED', 'YEAR_BASED', 'CREDIT_BASED', 'CUMULATIVE');

-- CreateEnum
CREATE TYPE "CertificateCategory" AS ENUM ('PROFESSIONAL', 'COURSE', 'WORKSHOP', 'TRAINING', 'BOOTCAMP', 'COMPETITION', 'HACKATHON', 'SEMINAR', 'WEBINAR', 'LICENSE', 'CUSTOM');

-- CreateEnum
CREATE TYPE "CertificateLevel" AS ENUM ('BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT');

-- CreateEnum
CREATE TYPE "CertificateStatus" AS ENUM ('ACTIVE', 'EXPIRED', 'REVOKED', 'PENDING');

-- CreateEnum
CREATE TYPE "ResearchCategory" AS ENUM ('ARTIFICIAL_INTELLIGENCE', 'MACHINE_LEARNING', 'COMPUTER_SCIENCE', 'CYBER_SECURITY', 'DATA_SCIENCE', 'SOFTWARE_ENGINEERING', 'ELECTRICAL_ENGINEERING', 'CIVIL_ENGINEERING', 'MECHANICAL_ENGINEERING', 'MATHEMATICS', 'PHYSICS', 'CUSTOM');

-- CreateEnum
CREATE TYPE "PublicationType" AS ENUM ('JOURNAL_PUBLICATION', 'CONFERENCE_PUBLICATION', 'BOOK_CHAPTER', 'BOOK', 'TECHNICAL_REPORT', 'WHITE_PAPER', 'PREPRINT', 'DATASET', 'POSTER', 'PRESENTATION_SLIDES', 'RESEARCH_NOTE', 'CUSTOM');

-- CreateEnum
CREATE TYPE "PublicationStatus" AS ENUM ('DRAFT', 'SUBMITTED', 'UNDER_REVIEW', 'ACCEPTED', 'PUBLISHED', 'REJECTED', 'WITHDRAWN', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "ProjectType" AS ENUM ('SOFTWARE', 'ACADEMIC', 'RESEARCH', 'PROFESSIONAL', 'OPEN_SOURCE', 'CLIENT', 'PERSONAL', 'CUSTOM');

-- CreateEnum
CREATE TYPE "ProjectCategory" AS ENUM ('SOFTWARE', 'WEB_APPLICATION', 'MOBILE_APPLICATION', 'DESKTOP_APPLICATION', 'AI_PROJECT', 'MACHINE_LEARNING', 'DEEP_LEARNING', 'RESEARCH', 'CYBER_SECURITY', 'DATA_SCIENCE', 'CLOUD', 'DEVOPS', 'IOT', 'BLOCKCHAIN', 'GAME_DEVELOPMENT', 'AUTOMATION', 'CUSTOM');

-- CreateEnum
CREATE TYPE "ProjectStatus" AS ENUM ('PLANNING', 'DEVELOPMENT', 'TESTING', 'DEPLOYMENT', 'COMPLETED', 'MAINTENANCE', 'ON_HOLD', 'ARCHIVED', 'DEPRECATED');

-- CreateEnum
CREATE TYPE "ProjectPriority" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');

-- CreateEnum
CREATE TYPE "ProjectDifficulty" AS ENUM ('BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT');

-- CreateEnum
CREATE TYPE "ProfilePlatform" AS ENUM ('GITHUB', 'GITLAB', 'BITBUCKET', 'LINKEDIN', 'GOOGLE_SCHOLAR', 'RESEARCHGATE', 'ORCID', 'KAGGLE', 'HUGGING_FACE', 'STACK_OVERFLOW', 'MEDIUM', 'DEV_TO', 'HASHNODE', 'BEHANCE', 'DRIBBBLE', 'FIGMA', 'DOCKER_HUB', 'NPM', 'PYPI', 'GOOGLE_PLAY', 'APPLE_APP_STORE', 'YOUTUBE', 'X_TWITTER', 'PERSONAL_WEBSITE', 'CUSTOM');

-- CreateEnum
CREATE TYPE "ProfileGroup" AS ENUM ('DEVELOPMENT', 'RESEARCH', 'DESIGN', 'LEARNING', 'COMMUNITY', 'CAREER', 'BUSINESS', 'CUSTOM');

-- CreateEnum
CREATE TYPE "SkillCategory" AS ENUM ('PROGRAMMING', 'FRAMEWORKS', 'LIBRARIES', 'DATABASES', 'CLOUD', 'DEVOPS', 'CYBER_SECURITY', 'NETWORKING', 'ARTIFICIAL_INTELLIGENCE', 'MACHINE_LEARNING', 'DEEP_LEARNING', 'DATA_SCIENCE', 'SOFTWARE_ENGINEERING', 'UI_UX', 'DESIGN', 'PROJECT_MANAGEMENT', 'COMMUNICATION', 'LEADERSHIP', 'RESEARCH', 'LANGUAGES', 'CUSTOM');

-- CreateEnum
CREATE TYPE "SkillLevel" AS ENUM ('BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT', 'PROFESSIONAL', 'CUSTOM');

-- CreateEnum
CREATE TYPE "EvidenceType" AS ENUM ('CERTIFICATE', 'PROJECT', 'RESEARCH_PAPER', 'PUBLICATION', 'ACADEMIC_RECORD', 'COURSE', 'EXPERIENCE', 'GITHUB_REPOSITORY', 'GITLAB_REPOSITORY', 'PORTFOLIO', 'AWARD', 'COMPETITION', 'CUSTOM_EVIDENCE');

-- CreateEnum
CREATE TYPE "ResumeType" AS ENUM ('ATS_RESUME', 'ACADEMIC_RESUME', 'RESEARCH_RESUME', 'INDUSTRY_RESUME', 'SCHOLARSHIP_RESUME', 'INTERNSHIP_RESUME', 'CUSTOM_RESUME');

-- CreateEnum
CREATE TYPE "ResumeTemplate" AS ENUM ('MODERN', 'MINIMAL', 'PROFESSIONAL', 'ACADEMIC', 'RESEARCH', 'CORPORATE', 'CREATIVE');

-- CreateEnum
CREATE TYPE "ExperienceType" AS ENUM ('EMPLOYMENT', 'INTERNSHIP', 'FREELANCE', 'RESEARCH_ASSISTANT', 'TEACHING_ASSISTANT', 'VOLUNTEER', 'LEADERSHIP', 'CUSTOM');

-- CreateEnum
CREATE TYPE "ReferenceType" AS ENUM ('ACADEMIC', 'PROFESSIONAL', 'RESEARCH', 'CUSTOM');

-- CreateEnum
CREATE TYPE "CoverLetterType" AS ENUM ('JOB_SPECIFIC', 'SCHOLARSHIP', 'UNIVERSITY_APPLICATION', 'RESEARCH_POSITION', 'INTERNSHIP', 'CUSTOM');

-- CreateEnum
CREATE TYPE "RecipientType" AS ENUM ('UNIVERSITY', 'SCHOLARSHIP_COMMITTEE', 'EMPLOYER', 'RECRUITER', 'RESEARCH_SUPERVISOR', 'GOVERNMENT', 'IMMIGRATION', 'CLIENT', 'FRIEND', 'FAMILY', 'CUSTOM');

-- CreateEnum
CREATE TYPE "PermissionType" AS ENUM ('VIEW_ONLY', 'DOWNLOAD', 'PRINT', 'WATERMARKED_VIEW', 'PASSWORD_PROTECTED', 'TEMPORARY_ACCESS', 'PERMANENT_ACCESS');

-- CreateEnum
CREATE TYPE "PackageType" AS ENUM ('JOB_PACKAGE', 'UNIVERSITY_PACKAGE', 'SCHOLARSHIP_PACKAGE', 'RESEARCH_PACKAGE', 'CUSTOM_PACKAGE');

-- CreateEnum
CREATE TYPE "ShareEventType" AS ENUM ('VIEW', 'DOWNLOAD', 'FAILED_PASSWORD', 'EXPIRED_ATTEMPT', 'REVOKED_ATTEMPT');

-- CreateEnum
CREATE TYPE "NodeType" AS ENUM ('PROFILE', 'ACADEMIC', 'CERTIFICATE', 'RESEARCH', 'PROJECT', 'SKILL', 'RESUME', 'PROFESSIONAL_PROFILE', 'SHARE_LINK', 'VAULT_DOCUMENT');

-- CreateEnum
CREATE TYPE "RelationshipType" AS ENUM ('CERTIFICATE_TO_SKILL', 'SKILL_TO_PROJECT', 'PROJECT_TO_RESEARCH', 'RESEARCH_TO_PUBLICATION', 'PUBLICATION_TO_ACADEMIC', 'PROJECT_TO_GITHUB', 'GITHUB_TO_SKILL', 'RESUME_TO_CERTIFICATE', 'RESUME_TO_PROJECT', 'RESEARCH_TO_DATASET', 'PROJECT_TO_PORTFOLIO', 'CUSTOM_RELATION');

-- CreateEnum
CREATE TYPE "RecommendationType" AS ENUM ('SKILL_GAP', 'PROJECT_SUGGESTION', 'CERTIFICATE_RENEWAL', 'RESUME_IMPROVEMENT', 'CAREER_GROWTH');

-- CreateEnum
CREATE TYPE "InsightCategory" AS ENUM ('ACADEMIC', 'RESEARCH', 'CAREER', 'SKILL', 'PROJECT', 'GROWTH');

-- CreateEnum
CREATE TYPE "VaultDocumentCategory" AS ENUM ('IDENTITY', 'PASSPORT', 'NATIONAL_ID', 'DRIVING_LICENSE', 'VISA', 'RESIDENCE_PERMIT', 'BIRTH_CERTIFICATE', 'MARRIAGE_CERTIFICATE', 'EDUCATION', 'DEGREE_CERTIFICATE', 'TRANSCRIPT', 'LETTER_OF_ADMISSION', 'SCHOLARSHIP_LETTER', 'FINANCIAL', 'BANK_STATEMENT', 'TAX_DOCUMENT', 'INSURANCE_POLICY', 'PAYSLIP', 'MEDICAL', 'VACCINATION_RECORD', 'HEALTH_CERTIFICATE', 'MEDICAL_REPORT', 'PROFESSIONAL', 'EMPLOYMENT_CONTRACT', 'REFERENCE_LETTER', 'NON_DISCLOSURE_AGREEMENT', 'WORK_PERMIT', 'LEGAL', 'POWER_OF_ATTORNEY', 'COURT_DOCUMENT', 'PROPERTY_DOCUMENT', 'TECHNICAL', 'API_KEY_DOCUMENT', 'SSH_KEY_BACKUP', 'SECURITY_CERTIFICATE', 'CUSTOM');

-- CreateEnum
CREATE TYPE "VaultSecurityLevel" AS ENUM ('PUBLIC', 'INTERNAL', 'CONFIDENTIAL', 'SECRET', 'TOP_SECRET');

-- CreateEnum
CREATE TYPE "VaultDocumentStatus" AS ENUM ('ACTIVE', 'EXPIRED', 'REVOKED', 'ARCHIVED', 'PENDING_REVIEW');

-- CreateEnum
CREATE TYPE "VaultAuditAction" AS ENUM ('DOCUMENT_CREATED', 'DOCUMENT_VIEWED', 'DOCUMENT_DOWNLOADED', 'DOCUMENT_UPDATED', 'DOCUMENT_DELETED', 'DOCUMENT_ARCHIVED', 'DOCUMENT_RESTORED', 'INTEGRITY_VERIFIED', 'INTEGRITY_FAILED', 'SECURITY_SCORE_COMPUTED', 'EXPIRY_REMINDER_SENT');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "email_verified" BOOLEAN NOT NULL DEFAULT false,
    "image" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sessions" (
    "id" TEXT NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "token" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "ip_address" TEXT,
    "user_agent" TEXT,
    "user_id" TEXT NOT NULL,

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "accounts" (
    "id" TEXT NOT NULL,
    "account_id" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "access_token" TEXT,
    "refresh_token" TEXT,
    "id_token" TEXT,
    "access_token_expires_at" TIMESTAMP(3),
    "refresh_token_expires_at" TIMESTAMP(3),
    "scope" TEXT,
    "password" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "accounts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "verifications" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "verifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "identities" (
    "id" TEXT NOT NULL DEFAULT 'identityos',
    "owner_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "identities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "owner_profiles" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "handle" TEXT NOT NULL,
    "headline" TEXT,
    "location" TEXT,
    "bio" TEXT,
    "phone" TEXT,
    "website" TEXT,
    "linkedin" TEXT,
    "github" TEXT,
    "languages" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "is_public" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "owner_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "academic_records" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "institution" TEXT NOT NULL,
    "institution_logo" TEXT,
    "country" TEXT NOT NULL,
    "city" TEXT,
    "education_level" "EducationLevel" NOT NULL,
    "program" TEXT NOT NULL,
    "department" TEXT,
    "faculty" TEXT,
    "major" TEXT,
    "minor" TEXT,
    "session" TEXT,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3),
    "current_status" "AcademicStatus" NOT NULL DEFAULT 'ENROLLED',
    "graduated" BOOLEAN NOT NULL DEFAULT false,
    "expected_graduation" TIMESTAMP(3),
    "student_id" TEXT,
    "registration_number" TEXT,
    "cgpa" DOUBLE PRECISION,
    "scale" DOUBLE PRECISION DEFAULT 4.0,
    "credits" DOUBLE PRECISION,
    "language" TEXT DEFAULT 'English',
    "description" TEXT,
    "achievements" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "activities" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "advisor" TEXT,
    "website" TEXT,
    "issuing_authority" TEXT,
    "signature" TEXT,
    "verification_status" "VerificationStatus" NOT NULL DEFAULT 'UNVERIFIED',
    "visibility" "Visibility" NOT NULL DEFAULT 'PUBLIC',
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "notes" TEXT,
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "academic_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "academic_transcripts" (
    "id" TEXT NOT NULL,
    "academic_record_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "type" "TranscriptType" NOT NULL DEFAULT 'CUMULATIVE',
    "cgpa" DOUBLE PRECISION,
    "total_credits" DOUBLE PRECISION,
    "passed_credits" DOUBLE PRECISION,
    "failed_courses_count" INTEGER NOT NULL DEFAULT 0,
    "current_status" TEXT,
    "verification_status" "VerificationStatus" NOT NULL DEFAULT 'UNVERIFIED',
    "verification_id" TEXT,
    "issue_date" TIMESTAMP(3),
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "academic_transcripts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "academic_semesters" (
    "id" TEXT NOT NULL,
    "academic_record_id" TEXT NOT NULL,
    "transcript_id" TEXT,
    "semester_number" INTEGER NOT NULL,
    "semester_name" TEXT NOT NULL,
    "academic_year" TEXT NOT NULL,
    "credits" DOUBLE PRECISION,
    "cgpa" DOUBLE PRECISION,
    "result_status" TEXT,
    "remarks" TEXT,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "academic_semesters_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "academic_courses" (
    "id" TEXT NOT NULL,
    "academic_record_id" TEXT NOT NULL,
    "semester_id" TEXT,
    "course_code" TEXT NOT NULL,
    "course_name" TEXT NOT NULL,
    "credit" DOUBLE PRECISION NOT NULL,
    "grade" TEXT NOT NULL,
    "grade_point" DOUBLE PRECISION,
    "instructor" TEXT,
    "remarks" TEXT,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "academic_courses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "academic_attachments" (
    "id" TEXT NOT NULL,
    "academic_record_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" "AttachmentCategory" NOT NULL DEFAULT 'OTHER',
    "file_url" TEXT NOT NULL,
    "file_name" TEXT NOT NULL,
    "file_type" TEXT NOT NULL,
    "file_size" INTEGER NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "academic_attachments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "professional_certificates" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "certificate_number" TEXT,
    "credential_id" TEXT,
    "issuer" TEXT NOT NULL,
    "issuer_logo" TEXT,
    "issue_date" TIMESTAMP(3) NOT NULL,
    "expiry_date" TIMESTAMP(3),
    "no_expiration" BOOLEAN NOT NULL DEFAULT true,
    "category" "CertificateCategory" NOT NULL DEFAULT 'PROFESSIONAL',
    "level" "CertificateLevel" NOT NULL DEFAULT 'INTERMEDIATE',
    "skills" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "description" TEXT,
    "verification_url" TEXT,
    "verification_id" TEXT,
    "qr_code_url" TEXT,
    "certificate_pdf" TEXT,
    "certificate_image" TEXT,
    "certificate_hash" TEXT,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "notes" TEXT,
    "visibility" "Visibility" NOT NULL DEFAULT 'PUBLIC',
    "status" "CertificateStatus" NOT NULL DEFAULT 'ACTIVE',
    "verification_status" "VerificationStatus" NOT NULL DEFAULT 'UNVERIFIED',
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "professional_certificates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "research_papers" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT,
    "abstract" TEXT,
    "keywords" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "category" "ResearchCategory" NOT NULL DEFAULT 'ARTIFICIAL_INTELLIGENCE',
    "research_area" TEXT,
    "publication_type" "PublicationType" NOT NULL DEFAULT 'JOURNAL_PUBLICATION',
    "publication_status" "PublicationStatus" NOT NULL DEFAULT 'PUBLISHED',
    "publication_date" TIMESTAMP(3),
    "journal" TEXT,
    "conference" TEXT,
    "publisher" TEXT,
    "volume" TEXT,
    "issue" TEXT,
    "pages" TEXT,
    "doi" TEXT,
    "isbn" TEXT,
    "issn" TEXT,
    "url" TEXT,
    "pdf_url" TEXT,
    "dataset_url" TEXT,
    "source_code_url" TEXT,
    "presentation_url" TEXT,
    "poster_url" TEXT,
    "language" TEXT DEFAULT 'English',
    "license" TEXT DEFAULT 'CC BY 4.0',
    "funding" TEXT,
    "grant" TEXT,
    "notes" TEXT,
    "citation_count" INTEGER NOT NULL DEFAULT 0,
    "authors" JSONB NOT NULL DEFAULT '[]',
    "supplementary_files" JSONB NOT NULL DEFAULT '[]',
    "external_links" JSONB NOT NULL DEFAULT '[]',
    "verification_status" "VerificationStatus" NOT NULL DEFAULT 'UNVERIFIED',
    "visibility" "Visibility" NOT NULL DEFAULT 'PUBLIC',
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "research_papers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "projects" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "short_name" TEXT,
    "slug" TEXT,
    "logo_url" TEXT,
    "thumbnail_url" TEXT,
    "cover_image_url" TEXT,
    "description" TEXT NOT NULL,
    "long_description" TEXT,
    "project_type" "ProjectType" NOT NULL DEFAULT 'SOFTWARE',
    "category" "ProjectCategory" NOT NULL DEFAULT 'WEB_APPLICATION',
    "status" "ProjectStatus" NOT NULL DEFAULT 'COMPLETED',
    "priority" "ProjectPriority" NOT NULL DEFAULT 'MEDIUM',
    "version" TEXT DEFAULT '1.0.0',
    "difficulty" "ProjectDifficulty" NOT NULL DEFAULT 'INTERMEDIATE',
    "team_size" INTEGER NOT NULL DEFAULT 1,
    "start_date" TIMESTAMP(3),
    "end_date" TIMESTAMP(3),
    "is_completed" BOOLEAN NOT NULL DEFAULT true,
    "is_featured" BOOLEAN NOT NULL DEFAULT false,
    "is_pinned" BOOLEAN NOT NULL DEFAULT false,
    "visibility" "Visibility" NOT NULL DEFAULT 'PUBLIC',
    "license" TEXT DEFAULT 'MIT',
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "notes" TEXT,
    "programming_languages" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "frameworks" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "libraries" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "databases" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "cloud_platforms" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "hosting" TEXT,
    "authentication" TEXT,
    "storage" TEXT,
    "ai_models" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "devops_tools" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "testing_tools" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "repository_provider" TEXT DEFAULT 'GitHub',
    "repository_url" TEXT,
    "repository_branch" TEXT DEFAULT 'main',
    "repository_visibility" TEXT DEFAULT 'Public',
    "commit_count" INTEGER NOT NULL DEFAULT 0,
    "release_tags_count" INTEGER NOT NULL DEFAULT 0,
    "issues_count" INTEGER NOT NULL DEFAULT 0,
    "pull_requests_count" INTEGER NOT NULL DEFAULT 0,
    "repository_status" TEXT DEFAULT 'Active',
    "live_demo_url" TEXT,
    "production_url" TEXT,
    "staging_url" TEXT,
    "documentation_url" TEXT,
    "api_docs_url" TEXT,
    "swagger_url" TEXT,
    "postman_url" TEXT,
    "figma_url" TEXT,
    "notion_url" TEXT,
    "video_demo_url" TEXT,
    "presentation_url" TEXT,
    "features" JSONB NOT NULL DEFAULT '[]',
    "milestones" JSONB NOT NULL DEFAULT '[]',
    "architecture_diagrams" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "screenshots" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "media_gallery" JSONB NOT NULL DEFAULT '[]',
    "attachments" JSONB NOT NULL DEFAULT '[]',
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "professional_profiles" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "platform" "ProfilePlatform" NOT NULL DEFAULT 'GITHUB',
    "custom_platform_name" TEXT,
    "username" TEXT NOT NULL,
    "display_name" TEXT,
    "profile_url" TEXT NOT NULL,
    "avatar_url" TEXT,
    "bio" TEXT,
    "group" "ProfileGroup" NOT NULL DEFAULT 'DEVELOPMENT',
    "followers" INTEGER NOT NULL DEFAULT 0,
    "following" INTEGER NOT NULL DEFAULT 0,
    "repositories" INTEGER NOT NULL DEFAULT 0,
    "stars" INTEGER NOT NULL DEFAULT 0,
    "publications" INTEGER NOT NULL DEFAULT 0,
    "projects" INTEGER NOT NULL DEFAULT 0,
    "skills" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "verification_status" "VerificationStatus" NOT NULL DEFAULT 'UNVERIFIED',
    "verification_badge" TEXT,
    "visibility" "Visibility" NOT NULL DEFAULT 'PUBLIC',
    "is_featured" BOOLEAN NOT NULL DEFAULT false,
    "is_pinned" BOOLEAN NOT NULL DEFAULT false,
    "is_favorite" BOOLEAN NOT NULL DEFAULT false,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "notes" TEXT,
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "professional_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "skills" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" "SkillCategory" NOT NULL DEFAULT 'PROGRAMMING',
    "subcategory" TEXT,
    "description" TEXT,
    "level" "SkillLevel" NOT NULL DEFAULT 'INTERMEDIATE',
    "years_of_experience" DOUBLE PRECISION NOT NULL DEFAULT 1.0,
    "confidence_score" INTEGER NOT NULL DEFAULT 80,
    "verification_status" "VerificationStatus" NOT NULL DEFAULT 'UNVERIFIED',
    "is_featured" BOOLEAN NOT NULL DEFAULT false,
    "is_pinned" BOOLEAN NOT NULL DEFAULT false,
    "visibility" "Visibility" NOT NULL DEFAULT 'PUBLIC',
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "notes" TEXT,
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "skills_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "skill_evidences" (
    "id" TEXT NOT NULL,
    "skill_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "evidence_type" "EvidenceType" NOT NULL DEFAULT 'PROJECT',
    "title" TEXT NOT NULL,
    "description" TEXT,
    "url" TEXT,
    "issuer" TEXT,
    "date" TIMESTAMP(3),
    "reference_id" TEXT,
    "verification_badge" TEXT,
    "relationship_strength" INTEGER NOT NULL DEFAULT 85,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "skill_evidences_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "career_experiences" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "experience_type" "ExperienceType" NOT NULL DEFAULT 'EMPLOYMENT',
    "location" TEXT,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3),
    "is_current" BOOLEAN NOT NULL DEFAULT false,
    "description" TEXT NOT NULL,
    "highlights" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "skills_used" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "projects_linked" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "verification_badge" TEXT,
    "notes" TEXT,
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "career_experiences_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "career_references" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "organization" TEXT NOT NULL,
    "email" TEXT,
    "phone" TEXT,
    "relationship" TEXT NOT NULL,
    "reference_type" "ReferenceType" NOT NULL DEFAULT 'PROFESSIONAL',
    "notes" TEXT,
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "career_references_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "resumes" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "target_role" TEXT,
    "target_company" TEXT,
    "resume_type" "ResumeType" NOT NULL DEFAULT 'ATS_RESUME',
    "template" "ResumeTemplate" NOT NULL DEFAULT 'MODERN',
    "summary" TEXT,
    "skills" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "ats_score" INTEGER NOT NULL DEFAULT 88,
    "content_json" JSONB NOT NULL DEFAULT '{}',
    "markdown_content" TEXT,
    "version" TEXT NOT NULL DEFAULT '1.0',
    "is_primary" BOOLEAN NOT NULL DEFAULT false,
    "is_featured" BOOLEAN NOT NULL DEFAULT false,
    "visibility" "Visibility" NOT NULL DEFAULT 'PUBLIC',
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "resumes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cover_letters" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "recipient_name" TEXT,
    "recipient_role" TEXT,
    "company_name" TEXT,
    "job_title" TEXT,
    "cover_letter_type" "CoverLetterType" NOT NULL DEFAULT 'JOB_SPECIFIC',
    "body" TEXT NOT NULL,
    "markdown_content" TEXT,
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cover_letters_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "share_links" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "slug" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "target_recipient" TEXT,
    "recipient_type" "RecipientType" NOT NULL DEFAULT 'EMPLOYER',
    "permission_type" "PermissionType" NOT NULL DEFAULT 'VIEW_ONLY',
    "is_password_protected" BOOLEAN NOT NULL DEFAULT false,
    "password_hash" TEXT,
    "access_pin" TEXT,
    "expires_at" TIMESTAMP(3),
    "max_views" INTEGER,
    "current_views" INTEGER NOT NULL DEFAULT 0,
    "allow_download" BOOLEAN NOT NULL DEFAULT true,
    "allow_print" BOOLEAN NOT NULL DEFAULT true,
    "is_watermarked" BOOLEAN NOT NULL DEFAULT false,
    "watermark_text" TEXT,
    "custom_message" TEXT,
    "allowed_modules" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "package_id" TEXT,
    "qr_code_url" TEXT,
    "verification_id" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "share_links_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "share_packages" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "package_type" "PackageType" NOT NULL DEFAULT 'JOB_PACKAGE',
    "included_modules" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "item_references" JSONB NOT NULL DEFAULT '{}',
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "share_packages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "share_access_logs" (
    "id" TEXT NOT NULL,
    "share_link_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "event_type" "ShareEventType" NOT NULL DEFAULT 'VIEW',
    "visitor_ip" TEXT,
    "country" TEXT,
    "city" TEXT,
    "user_agent" TEXT,
    "browser" TEXT,
    "device" TEXT,
    "accessed_module" TEXT,
    "metadata" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "share_access_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "share_verification_logs" (
    "id" TEXT NOT NULL,
    "share_link_id" TEXT NOT NULL,
    "verification_id" TEXT NOT NULL,
    "sha256_hash" TEXT NOT NULL,
    "verified_by_ip" TEXT,
    "status" TEXT NOT NULL DEFAULT 'VERIFIED_VALID',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "share_verification_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "knowledge_nodes" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "node_type" "NodeType" NOT NULL,
    "entity_id" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "category" TEXT,
    "confidence" INTEGER NOT NULL DEFAULT 90,
    "metadata_json" JSONB NOT NULL DEFAULT '{}',
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "knowledge_nodes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "knowledge_edges" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "source_node_id" TEXT NOT NULL,
    "target_node_id" TEXT NOT NULL,
    "relationship_type" "RelationshipType" NOT NULL DEFAULT 'CUSTOM_RELATION',
    "strength" INTEGER NOT NULL DEFAULT 85,
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "knowledge_edges_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ai_recommendations" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "recommendation_type" "RecommendationType" NOT NULL DEFAULT 'SKILL_GAP',
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "action_type" TEXT NOT NULL,
    "target_entity_id" TEXT,
    "priority" TEXT NOT NULL DEFAULT 'MEDIUM',
    "is_dismissed" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ai_recommendations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ai_insights" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "insight_category" "InsightCategory" NOT NULL DEFAULT 'GROWTH',
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "impact_score" INTEGER NOT NULL DEFAULT 88,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ai_insights_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "system_automation_rules" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "trigger_event" TEXT NOT NULL,
    "action_type" TEXT NOT NULL,
    "config_json" JSONB NOT NULL DEFAULT '{}',
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "last_run_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "system_automation_rules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "system_notifications" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "category" TEXT NOT NULL DEFAULT 'SYSTEM',
    "is_read" BOOLEAN NOT NULL DEFAULT false,
    "link_url" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "system_notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "system_api_keys" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "key_hash" TEXT NOT NULL,
    "prefix" TEXT NOT NULL,
    "expires_at" TIMESTAMP(3),
    "last_used_at" TIMESTAMP(3),
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "system_api_keys_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "system_webhooks" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "target_url" TEXT NOT NULL,
    "secret" TEXT NOT NULL,
    "events" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "system_webhooks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "system_audit_logs" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "resource" TEXT NOT NULL,
    "details" TEXT,
    "ip_address" TEXT,
    "user_agent" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "system_audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vault_documents" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "category" "VaultDocumentCategory" NOT NULL DEFAULT 'CUSTOM',
    "subcategory" TEXT,
    "security_level" "VaultSecurityLevel" NOT NULL DEFAULT 'CONFIDENTIAL',
    "status" "VaultDocumentStatus" NOT NULL DEFAULT 'ACTIVE',
    "file_name" TEXT NOT NULL,
    "file_type" TEXT NOT NULL,
    "file_size" INTEGER NOT NULL,
    "file_url" TEXT NOT NULL,
    "thumbnail_url" TEXT,
    "page_count" INTEGER,
    "mime_type" TEXT,
    "document_number" TEXT,
    "issuer" TEXT,
    "issuing_country" TEXT,
    "issuing_authority" TEXT,
    "language" TEXT DEFAULT 'English',
    "owner_name" TEXT,
    "issue_date" TIMESTAMP(3),
    "expiry_date" TIMESTAMP(3),
    "has_expiry" BOOLEAN NOT NULL DEFAULT false,
    "sha256_hash" TEXT,
    "integrity_status" TEXT NOT NULL DEFAULT 'UNVERIFIED',
    "last_verified_at" TIMESTAMP(3),
    "encryption_status" TEXT NOT NULL DEFAULT 'NONE',
    "encryption_algorithm" TEXT,
    "reminder_enabled" BOOLEAN NOT NULL DEFAULT false,
    "reminder_days_before" INTEGER NOT NULL DEFAULT 30,
    "last_reminder_sent_at" TIMESTAMP(3),
    "is_password_protected" BOOLEAN NOT NULL DEFAULT false,
    "password_hash" TEXT,
    "allow_download" BOOLEAN NOT NULL DEFAULT true,
    "allow_print" BOOLEAN NOT NULL DEFAULT false,
    "watermark_text" TEXT,
    "access_count" INTEGER NOT NULL DEFAULT 0,
    "last_accessed_at" TIMESTAMP(3),
    "version" TEXT NOT NULL DEFAULT '1.0',
    "previous_version_id" TEXT,
    "ai_extracted_metadata" JSONB NOT NULL DEFAULT '{}',
    "ocr_processed" BOOLEAN NOT NULL DEFAULT false,
    "auto_classified" BOOLEAN NOT NULL DEFAULT false,
    "confidence_score" INTEGER NOT NULL DEFAULT 0,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "notes" TEXT,
    "is_featured" BOOLEAN NOT NULL DEFAULT false,
    "is_pinned" BOOLEAN NOT NULL DEFAULT false,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "visibility" "Visibility" NOT NULL DEFAULT 'PRIVATE',
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "vault_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vault_audit_logs" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "document_id" TEXT,
    "action" "VaultAuditAction" NOT NULL DEFAULT 'DOCUMENT_VIEWED',
    "details" TEXT,
    "ip_address" TEXT,
    "user_agent" TEXT,
    "risk_score" INTEGER NOT NULL DEFAULT 0,
    "metadata" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "vault_audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "sessions_token_key" ON "sessions"("token");

-- CreateIndex
CREATE INDEX "sessions_user_id_idx" ON "sessions"("user_id");

-- CreateIndex
CREATE INDEX "accounts_user_id_idx" ON "accounts"("user_id");

-- CreateIndex
CREATE INDEX "verifications_identifier_idx" ON "verifications"("identifier");

-- CreateIndex
CREATE UNIQUE INDEX "identities_owner_id_key" ON "identities"("owner_id");

-- CreateIndex
CREATE UNIQUE INDEX "owner_profiles_user_id_key" ON "owner_profiles"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "owner_profiles_handle_key" ON "owner_profiles"("handle");

-- CreateIndex
CREATE INDEX "academic_records_user_id_idx" ON "academic_records"("user_id");

-- CreateIndex
CREATE INDEX "academic_records_education_level_idx" ON "academic_records"("education_level");

-- CreateIndex
CREATE INDEX "academic_records_institution_idx" ON "academic_records"("institution");

-- CreateIndex
CREATE INDEX "academic_records_is_archived_idx" ON "academic_records"("is_archived");

-- CreateIndex
CREATE INDEX "academic_records_deleted_at_idx" ON "academic_records"("deleted_at");

-- CreateIndex
CREATE INDEX "academic_transcripts_academic_record_id_idx" ON "academic_transcripts"("academic_record_id");

-- CreateIndex
CREATE INDEX "academic_semesters_academic_record_id_idx" ON "academic_semesters"("academic_record_id");

-- CreateIndex
CREATE INDEX "academic_semesters_transcript_id_idx" ON "academic_semesters"("transcript_id");

-- CreateIndex
CREATE INDEX "academic_courses_academic_record_id_idx" ON "academic_courses"("academic_record_id");

-- CreateIndex
CREATE INDEX "academic_courses_semester_id_idx" ON "academic_courses"("semester_id");

-- CreateIndex
CREATE INDEX "academic_attachments_academic_record_id_idx" ON "academic_attachments"("academic_record_id");

-- CreateIndex
CREATE INDEX "professional_certificates_user_id_idx" ON "professional_certificates"("user_id");

-- CreateIndex
CREATE INDEX "professional_certificates_category_idx" ON "professional_certificates"("category");

-- CreateIndex
CREATE INDEX "professional_certificates_issuer_idx" ON "professional_certificates"("issuer");

-- CreateIndex
CREATE INDEX "professional_certificates_status_idx" ON "professional_certificates"("status");

-- CreateIndex
CREATE INDEX "professional_certificates_verification_status_idx" ON "professional_certificates"("verification_status");

-- CreateIndex
CREATE INDEX "professional_certificates_is_archived_idx" ON "professional_certificates"("is_archived");

-- CreateIndex
CREATE INDEX "professional_certificates_deleted_at_idx" ON "professional_certificates"("deleted_at");

-- CreateIndex
CREATE INDEX "research_papers_user_id_idx" ON "research_papers"("user_id");

-- CreateIndex
CREATE INDEX "research_papers_category_idx" ON "research_papers"("category");

-- CreateIndex
CREATE INDEX "research_papers_publication_type_idx" ON "research_papers"("publication_type");

-- CreateIndex
CREATE INDEX "research_papers_publication_status_idx" ON "research_papers"("publication_status");

-- CreateIndex
CREATE INDEX "research_papers_doi_idx" ON "research_papers"("doi");

-- CreateIndex
CREATE INDEX "research_papers_is_archived_idx" ON "research_papers"("is_archived");

-- CreateIndex
CREATE INDEX "research_papers_deleted_at_idx" ON "research_papers"("deleted_at");

-- CreateIndex
CREATE INDEX "projects_user_id_idx" ON "projects"("user_id");

-- CreateIndex
CREATE INDEX "projects_project_type_idx" ON "projects"("project_type");

-- CreateIndex
CREATE INDEX "projects_category_idx" ON "projects"("category");

-- CreateIndex
CREATE INDEX "projects_status_idx" ON "projects"("status");

-- CreateIndex
CREATE INDEX "projects_is_featured_idx" ON "projects"("is_featured");

-- CreateIndex
CREATE INDEX "projects_is_pinned_idx" ON "projects"("is_pinned");

-- CreateIndex
CREATE INDEX "projects_is_archived_idx" ON "projects"("is_archived");

-- CreateIndex
CREATE INDEX "projects_deleted_at_idx" ON "projects"("deleted_at");

-- CreateIndex
CREATE INDEX "professional_profiles_user_id_idx" ON "professional_profiles"("user_id");

-- CreateIndex
CREATE INDEX "professional_profiles_platform_idx" ON "professional_profiles"("platform");

-- CreateIndex
CREATE INDEX "professional_profiles_group_idx" ON "professional_profiles"("group");

-- CreateIndex
CREATE INDEX "professional_profiles_verification_status_idx" ON "professional_profiles"("verification_status");

-- CreateIndex
CREATE INDEX "professional_profiles_is_featured_idx" ON "professional_profiles"("is_featured");

-- CreateIndex
CREATE INDEX "professional_profiles_is_pinned_idx" ON "professional_profiles"("is_pinned");

-- CreateIndex
CREATE INDEX "professional_profiles_is_archived_idx" ON "professional_profiles"("is_archived");

-- CreateIndex
CREATE INDEX "professional_profiles_deleted_at_idx" ON "professional_profiles"("deleted_at");

-- CreateIndex
CREATE INDEX "skills_user_id_idx" ON "skills"("user_id");

-- CreateIndex
CREATE INDEX "skills_category_idx" ON "skills"("category");

-- CreateIndex
CREATE INDEX "skills_level_idx" ON "skills"("level");

-- CreateIndex
CREATE INDEX "skills_verification_status_idx" ON "skills"("verification_status");

-- CreateIndex
CREATE INDEX "skills_is_featured_idx" ON "skills"("is_featured");

-- CreateIndex
CREATE INDEX "skills_is_pinned_idx" ON "skills"("is_pinned");

-- CreateIndex
CREATE INDEX "skills_is_archived_idx" ON "skills"("is_archived");

-- CreateIndex
CREATE INDEX "skills_deleted_at_idx" ON "skills"("deleted_at");

-- CreateIndex
CREATE INDEX "skill_evidences_skill_id_idx" ON "skill_evidences"("skill_id");

-- CreateIndex
CREATE INDEX "skill_evidences_user_id_idx" ON "skill_evidences"("user_id");

-- CreateIndex
CREATE INDEX "skill_evidences_evidence_type_idx" ON "skill_evidences"("evidence_type");

-- CreateIndex
CREATE INDEX "career_experiences_user_id_idx" ON "career_experiences"("user_id");

-- CreateIndex
CREATE INDEX "career_experiences_experience_type_idx" ON "career_experiences"("experience_type");

-- CreateIndex
CREATE INDEX "career_experiences_deleted_at_idx" ON "career_experiences"("deleted_at");

-- CreateIndex
CREATE INDEX "career_references_user_id_idx" ON "career_references"("user_id");

-- CreateIndex
CREATE INDEX "career_references_reference_type_idx" ON "career_references"("reference_type");

-- CreateIndex
CREATE INDEX "resumes_user_id_idx" ON "resumes"("user_id");

-- CreateIndex
CREATE INDEX "resumes_resume_type_idx" ON "resumes"("resume_type");

-- CreateIndex
CREATE INDEX "resumes_template_idx" ON "resumes"("template");

-- CreateIndex
CREATE INDEX "resumes_is_primary_idx" ON "resumes"("is_primary");

-- CreateIndex
CREATE INDEX "cover_letters_user_id_idx" ON "cover_letters"("user_id");

-- CreateIndex
CREATE INDEX "cover_letters_cover_letter_type_idx" ON "cover_letters"("cover_letter_type");

-- CreateIndex
CREATE UNIQUE INDEX "share_links_token_key" ON "share_links"("token");

-- CreateIndex
CREATE UNIQUE INDEX "share_links_slug_key" ON "share_links"("slug");

-- CreateIndex
CREATE INDEX "share_links_user_id_idx" ON "share_links"("user_id");

-- CreateIndex
CREATE INDEX "share_links_token_idx" ON "share_links"("token");

-- CreateIndex
CREATE INDEX "share_links_slug_idx" ON "share_links"("slug");

-- CreateIndex
CREATE INDEX "share_links_recipient_type_idx" ON "share_links"("recipient_type");

-- CreateIndex
CREATE INDEX "share_links_is_active_idx" ON "share_links"("is_active");

-- CreateIndex
CREATE INDEX "share_packages_user_id_idx" ON "share_packages"("user_id");

-- CreateIndex
CREATE INDEX "share_packages_package_type_idx" ON "share_packages"("package_type");

-- CreateIndex
CREATE INDEX "share_access_logs_share_link_id_idx" ON "share_access_logs"("share_link_id");

-- CreateIndex
CREATE INDEX "share_access_logs_user_id_idx" ON "share_access_logs"("user_id");

-- CreateIndex
CREATE INDEX "share_access_logs_event_type_idx" ON "share_access_logs"("event_type");

-- CreateIndex
CREATE INDEX "share_verification_logs_share_link_id_idx" ON "share_verification_logs"("share_link_id");

-- CreateIndex
CREATE INDEX "share_verification_logs_verification_id_idx" ON "share_verification_logs"("verification_id");

-- CreateIndex
CREATE INDEX "knowledge_nodes_user_id_idx" ON "knowledge_nodes"("user_id");

-- CreateIndex
CREATE INDEX "knowledge_nodes_node_type_idx" ON "knowledge_nodes"("node_type");

-- CreateIndex
CREATE UNIQUE INDEX "knowledge_nodes_user_id_entity_id_key" ON "knowledge_nodes"("user_id", "entity_id");

-- CreateIndex
CREATE INDEX "knowledge_edges_user_id_idx" ON "knowledge_edges"("user_id");

-- CreateIndex
CREATE INDEX "knowledge_edges_source_node_id_idx" ON "knowledge_edges"("source_node_id");

-- CreateIndex
CREATE INDEX "knowledge_edges_target_node_id_idx" ON "knowledge_edges"("target_node_id");

-- CreateIndex
CREATE INDEX "knowledge_edges_relationship_type_idx" ON "knowledge_edges"("relationship_type");

-- CreateIndex
CREATE INDEX "ai_recommendations_user_id_idx" ON "ai_recommendations"("user_id");

-- CreateIndex
CREATE INDEX "ai_recommendations_recommendation_type_idx" ON "ai_recommendations"("recommendation_type");

-- CreateIndex
CREATE INDEX "ai_recommendations_is_dismissed_idx" ON "ai_recommendations"("is_dismissed");

-- CreateIndex
CREATE INDEX "ai_insights_user_id_idx" ON "ai_insights"("user_id");

-- CreateIndex
CREATE INDEX "ai_insights_insight_category_idx" ON "ai_insights"("insight_category");

-- CreateIndex
CREATE INDEX "system_automation_rules_user_id_idx" ON "system_automation_rules"("user_id");

-- CreateIndex
CREATE INDEX "system_notifications_user_id_idx" ON "system_notifications"("user_id");

-- CreateIndex
CREATE INDEX "system_notifications_is_read_idx" ON "system_notifications"("is_read");

-- CreateIndex
CREATE INDEX "system_api_keys_user_id_idx" ON "system_api_keys"("user_id");

-- CreateIndex
CREATE INDEX "system_webhooks_user_id_idx" ON "system_webhooks"("user_id");

-- CreateIndex
CREATE INDEX "system_audit_logs_user_id_idx" ON "system_audit_logs"("user_id");

-- CreateIndex
CREATE INDEX "system_audit_logs_action_idx" ON "system_audit_logs"("action");

-- CreateIndex
CREATE INDEX "vault_documents_user_id_idx" ON "vault_documents"("user_id");

-- CreateIndex
CREATE INDEX "vault_documents_category_idx" ON "vault_documents"("category");

-- CreateIndex
CREATE INDEX "vault_documents_security_level_idx" ON "vault_documents"("security_level");

-- CreateIndex
CREATE INDEX "vault_documents_status_idx" ON "vault_documents"("status");

-- CreateIndex
CREATE INDEX "vault_documents_expiry_date_idx" ON "vault_documents"("expiry_date");

-- CreateIndex
CREATE INDEX "vault_documents_integrity_status_idx" ON "vault_documents"("integrity_status");

-- CreateIndex
CREATE INDEX "vault_documents_is_archived_idx" ON "vault_documents"("is_archived");

-- CreateIndex
CREATE INDEX "vault_documents_deleted_at_idx" ON "vault_documents"("deleted_at");

-- CreateIndex
CREATE INDEX "vault_audit_logs_user_id_idx" ON "vault_audit_logs"("user_id");

-- CreateIndex
CREATE INDEX "vault_audit_logs_document_id_idx" ON "vault_audit_logs"("document_id");

-- CreateIndex
CREATE INDEX "vault_audit_logs_action_idx" ON "vault_audit_logs"("action");

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts" ADD CONSTRAINT "accounts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "identities" ADD CONSTRAINT "identities_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "owner_profiles" ADD CONSTRAINT "owner_profiles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "academic_records" ADD CONSTRAINT "academic_records_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "academic_transcripts" ADD CONSTRAINT "academic_transcripts_academic_record_id_fkey" FOREIGN KEY ("academic_record_id") REFERENCES "academic_records"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "academic_semesters" ADD CONSTRAINT "academic_semesters_academic_record_id_fkey" FOREIGN KEY ("academic_record_id") REFERENCES "academic_records"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "academic_semesters" ADD CONSTRAINT "academic_semesters_transcript_id_fkey" FOREIGN KEY ("transcript_id") REFERENCES "academic_transcripts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "academic_courses" ADD CONSTRAINT "academic_courses_academic_record_id_fkey" FOREIGN KEY ("academic_record_id") REFERENCES "academic_records"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "academic_courses" ADD CONSTRAINT "academic_courses_semester_id_fkey" FOREIGN KEY ("semester_id") REFERENCES "academic_semesters"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "academic_attachments" ADD CONSTRAINT "academic_attachments_academic_record_id_fkey" FOREIGN KEY ("academic_record_id") REFERENCES "academic_records"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "professional_certificates" ADD CONSTRAINT "professional_certificates_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "professional_profiles" ADD CONSTRAINT "professional_profiles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "skills" ADD CONSTRAINT "skills_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "skill_evidences" ADD CONSTRAINT "skill_evidences_skill_id_fkey" FOREIGN KEY ("skill_id") REFERENCES "skills"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "career_experiences" ADD CONSTRAINT "career_experiences_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "career_references" ADD CONSTRAINT "career_references_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resumes" ADD CONSTRAINT "resumes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cover_letters" ADD CONSTRAINT "cover_letters_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "share_links" ADD CONSTRAINT "share_links_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "share_links" ADD CONSTRAINT "share_links_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "share_packages"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "share_packages" ADD CONSTRAINT "share_packages_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "share_access_logs" ADD CONSTRAINT "share_access_logs_share_link_id_fkey" FOREIGN KEY ("share_link_id") REFERENCES "share_links"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "share_access_logs" ADD CONSTRAINT "share_access_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "share_verification_logs" ADD CONSTRAINT "share_verification_logs_share_link_id_fkey" FOREIGN KEY ("share_link_id") REFERENCES "share_links"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "knowledge_nodes" ADD CONSTRAINT "knowledge_nodes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "knowledge_edges" ADD CONSTRAINT "knowledge_edges_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "knowledge_edges" ADD CONSTRAINT "knowledge_edges_source_node_id_fkey" FOREIGN KEY ("source_node_id") REFERENCES "knowledge_nodes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "knowledge_edges" ADD CONSTRAINT "knowledge_edges_target_node_id_fkey" FOREIGN KEY ("target_node_id") REFERENCES "knowledge_nodes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ai_recommendations" ADD CONSTRAINT "ai_recommendations_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ai_insights" ADD CONSTRAINT "ai_insights_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "system_automation_rules" ADD CONSTRAINT "system_automation_rules_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "system_notifications" ADD CONSTRAINT "system_notifications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "system_api_keys" ADD CONSTRAINT "system_api_keys_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "system_webhooks" ADD CONSTRAINT "system_webhooks_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "system_audit_logs" ADD CONSTRAINT "system_audit_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vault_documents" ADD CONSTRAINT "vault_documents_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vault_audit_logs" ADD CONSTRAINT "vault_audit_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vault_audit_logs" ADD CONSTRAINT "vault_audit_logs_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "vault_documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;
