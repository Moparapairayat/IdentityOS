"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  Trash2,
  BookOpen,
  Calendar,
  GraduationCap,
  Paperclip,
  Award,
  Globe,
  FileText,
  Building,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AcademicRecordValues, academicRecordSchema } from "../schemas/academic-schema";
import { OrganizationSelectInput } from "@/features/organizations/components/organization-select-input";

interface AcademicRecordFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: AcademicRecordValues) => Promise<void>;
  initialData?: any;
  title: string;
}

const educationLevelOptions = [
  { value: "PRIMARY", label: "Primary School" },
  { value: "SECONDARY", label: "Secondary School" },
  { value: "SSC", label: "SSC (Secondary School Certificate)" },
  { value: "HSC", label: "HSC (Higher Secondary Certificate)" },
  { value: "DIPLOMA", label: "Diploma" },
  { value: "ASSOCIATE_DEGREE", label: "Associate Degree" },
  { value: "BACHELOR", label: "Bachelor's Degree" },
  { value: "MASTER", label: "Master's Degree" },
  { value: "PHD", label: "PhD / Doctorate" },
  { value: "POST_DOCTORATE", label: "Post Doctorate" },
  { value: "PROFESSIONAL_PROGRAMS", label: "Professional Certificate / Executive Program" },
  { value: "CUSTOM", label: "Custom Academic Record" },
];

const statusOptions = [
  { value: "ENROLLED", label: "Currently Enrolled" },
  { value: "GRADUATED", label: "Graduated" },
  { value: "EXPECTED_GRADUATION", label: "Expected Graduation" },
  { value: "ON_LEAVE", label: "On Leave" },
  { value: "DROPPED", label: "Dropped" },
];

const verificationOptions = [
  { value: "UNVERIFIED", label: "Unverified" },
  { value: "PENDING", label: "Pending Verification" },
  { value: "VERIFIED", label: "Verified" },
  { value: "REJECTED", label: "Rejected" },
];

const visibilityOptions = [
  { value: "PUBLIC", label: "Public" },
  { value: "PRIVATE", label: "Private" },
  { value: "UNLISTED", label: "Unlisted" },
];

const attachmentCategoryOptions = [
  { value: "TRANSCRIPT_PDF", label: "Transcript PDF" },
  { value: "RECOMMENDATION_LETTER", label: "Recommendation Letter" },
  { value: "ENROLLMENT_LETTER", label: "Enrollment Letter" },
  { value: "GRADUATION_CERTIFICATE", label: "Graduation Certificate" },
  { value: "DIPLOMA_CERTIFICATE", label: "Diploma / Degree Certificate" },
  { value: "OTHER", label: "Other Document" },
];

export function AcademicRecordFormDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  title,
}: AcademicRecordFormDialogProps) {
  const [activeTab, setActiveTab] = useState("basic");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form states
  const [issuerSelect, setIssuerSelect] = useState("Custom Organization");
  const [institution, setInstitution] = useState("");
  const [institutionLogo, setInstitutionLogo] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [educationLevel, setEducationLevel] = useState<any>("BACHELOR");
  const [program, setProgram] = useState("");
  const [department, setDepartment] = useState("");
  const [faculty, setFaculty] = useState("");
  const [major, setMajor] = useState("");
  const [minor, setMinor] = useState("");
  const [session, setSession] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentStatus, setCurrentStatus] = useState<any>("ENROLLED");
  const [graduated, setGraduated] = useState(false);
  const [expectedGraduation, setExpectedGraduation] = useState("");
  const [studentId, setStudentId] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [cgpa, setCgpa] = useState<string>("");
  const [scale, setScale] = useState<string>("4.0");
  const [credits, setCredits] = useState<string>("");
  const [language, setLanguage] = useState("English");
  const [description, setDescription] = useState("");
  const [thesisTitle, setThesisTitle] = useState("");
  const [academicHonors, setAcademicHonors] = useState("");
  const [achievements, setAchievements] = useState<string[]>([]);
  const [newAchievement, setNewAchievement] = useState("");
  const [activities, setActivities] = useState<string[]>([]);
  const [newActivity, setNewActivity] = useState("");
  const [advisor, setAdvisor] = useState("");
  const [website, setWebsite] = useState("");
  const [verificationStatus, setVerificationStatus] = useState<any>("UNVERIFIED");
  const [visibility, setVisibility] = useState<any>("PUBLIC");
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [notes, setNotes] = useState("");
  const [issuingAuthority, setIssuingAuthority] = useState("");
  const [signature, setSignature] = useState("");

  // Dynamic nested lists
  const [semesters, setSemesters] = useState<any[]>([]);
  const [attachments, setAttachments] = useState<any[]>([]);

  useEffect(() => {
    if (initialData) {
      setInstitution(initialData.institution || "");
      setInstitutionLogo(initialData.institutionLogo || "");
      setCountry(initialData.country || "");
      setCity(initialData.city || "");
      setEducationLevel(initialData.educationLevel || "BACHELOR");
      setProgram(initialData.program || "");
      setDepartment(initialData.department || "");
      setFaculty(initialData.faculty || "");
      setMajor(initialData.major || "");
      setMinor(initialData.minor || "");
      setSession(initialData.session || "");
      setStartDate(
        initialData.startDate
          ? new Date(initialData.startDate).toISOString().split("T")[0]
          : ""
      );
      setEndDate(
        initialData.endDate
          ? new Date(initialData.endDate).toISOString().split("T")[0]
          : ""
      );
      setCurrentStatus(initialData.currentStatus || "ENROLLED");
      setGraduated(Boolean(initialData.graduated));
      setExpectedGraduation(
        initialData.expectedGraduation
          ? new Date(initialData.expectedGraduation).toISOString().split("T")[0]
          : ""
      );
      setStudentId(initialData.studentId || "");
      setRegistrationNumber(initialData.registrationNumber || "");
      setCgpa(initialData.cgpa !== null && initialData.cgpa !== undefined ? String(initialData.cgpa) : "");
      setScale(initialData.scale ? String(initialData.scale) : "4.0");
      setCredits(initialData.credits ? String(initialData.credits) : "");
      setLanguage(initialData.language || "English");
      setDescription(initialData.description || "");
      setAchievements(initialData.achievements || []);
      setActivities(initialData.activities || []);
      setAdvisor(initialData.advisor || "");
      setWebsite(initialData.website || "");
      setVerificationStatus(initialData.verificationStatus || "UNVERIFIED");
      setVisibility(initialData.visibility || "PUBLIC");
      setTags(initialData.tags || []);
      setNotes(initialData.notes || "");
      const notesStr = initialData.notes || "";
      setThesisTitle(notesStr.includes("Thesis:") ? notesStr.split("Thesis:")[1]?.split("\n")[0]?.trim() || "" : "");
      setAcademicHonors(notesStr.includes("Honors:") ? notesStr.split("Honors:")[1]?.split("\n")[0]?.trim() || "" : "");
      setIssuingAuthority(initialData.issuingAuthority || "");
      setSignature(initialData.signature || "");
      setSemesters(initialData.semesters || []);
      setAttachments(initialData.attachments || []);
    } else {
      // Reset defaults
      setInstitution("");
      setInstitutionLogo("");
      setCountry("");
      setCity("");
      setEducationLevel("BACHELOR");
      setProgram("");
      setDepartment("");
      setFaculty("");
      setMajor("");
      setMinor("");
      setSession("");
      setStartDate("");
      setEndDate("");
      setCurrentStatus("ENROLLED");
      setGraduated(false);
      setExpectedGraduation("");
      setStudentId("");
      setRegistrationNumber("");
      setCgpa("");
      setScale("4.0");
      setCredits("");
      setLanguage("English");
      setDescription("");
      setThesisTitle("");
      setAcademicHonors("");
      setAchievements([]);
      setActivities([]);
      setAdvisor("");
      setWebsite("");
      setVerificationStatus("UNVERIFIED");
      setVisibility("PUBLIC");
      setTags([]);
      setNotes("");
      setIssuingAuthority("");
      setSignature("");
      setSemesters([]);
      setAttachments([]);
    }
    setErrorMsg(null);
  }, [initialData, isOpen]);

  // Semester helpers
  const handleAddSemester = () => {
    setSemesters((prev) => [
      ...prev,
      {
        semesterNumber: prev.length + 1,
        semesterName: `Semester ${prev.length + 1}`,
        academicYear: new Date().getFullYear().toString(),
        credits: 0,
        cgpa: 0,
        courses: [],
      },
    ]);
  };

  const handleRemoveSemester = (index: number) => {
    setSemesters((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddCourseToSemester = (semIndex: number) => {
    setSemesters((prev) =>
      prev.map((sem, i) => {
        if (i === semIndex) {
          return {
            ...sem,
            courses: [
              ...(sem.courses || []),
              {
                courseCode: `COURSE-${(sem.courses?.length || 0) + 1}`,
                courseName: "New Course",
                credit: 3,
                grade: "A",
                gradePoint: 4.0,
              },
            ],
          };
        }
        return sem;
      })
    );
  };

  const handleRemoveCourseFromSemester = (semIndex: number, courseIndex: number) => {
    setSemesters((prev) =>
      prev.map((sem, i) => {
        if (i === semIndex) {
          return {
            ...sem,
            courses: sem.courses.filter((_: any, cIdx: number) => cIdx !== courseIndex),
          };
        }
        return sem;
      })
    );
  };

  // Attachment helper
  const handleAddAttachment = () => {
    setAttachments((prev) => [
      ...prev,
      {
        title: "Academic Certificate",
        category: "GRADUATION_CERTIFICATE",
        fileUrl: "https://example.com/certificate.pdf",
        fileName: "certificate.pdf",
        fileType: "application/pdf",
        fileSize: 1024 * 500,
      },
    ]);
  };

  const handleRemoveAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    try {
      setIsSubmitting(true);
      const parsedValues = academicRecordSchema.parse({
        institution,
        institutionLogo: institutionLogo || undefined,
        country,
        city: city || undefined,
        educationLevel,
        program,
        department: department || undefined,
        faculty: faculty || undefined,
        major: major || undefined,
        minor: minor || undefined,
        session: session || undefined,
        startDate: startDate ? new Date(startDate) : new Date(),
        endDate: endDate ? new Date(endDate) : undefined,
        currentStatus,
        graduated,
        expectedGraduation: expectedGraduation ? new Date(expectedGraduation) : undefined,
        studentId: studentId || undefined,
        registrationNumber: registrationNumber || undefined,
        cgpa: cgpa !== "" ? parseFloat(cgpa) : undefined,
        scale: scale !== "" ? parseFloat(scale) : 4.0,
        credits: credits !== "" ? parseFloat(credits) : undefined,
        language: language || "English",
        description: description || undefined,
        achievements,
        activities,
        advisor: advisor || undefined,
        website: website || undefined,
        issuingAuthority: issuingAuthority || undefined,
        signature: signature || undefined,
        verificationStatus,
        visibility,
        tags,
        notes: [
          notes,
          thesisTitle ? `Thesis: ${thesisTitle}` : null,
          academicHonors ? `Honors: ${academicHonors}` : null,
        ].filter(Boolean).join("\n") || undefined,
        semesters,
        attachments,
      });

      await onSubmit(parsedValues);
      onClose();
    } catch (err: any) {
      if (err.errors && err.errors[0]?.message) {
        setErrorMsg(err.errors[0].message);
      } else {
        setErrorMsg(err.message || "Failed to save record");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <GraduationCap className="size-6 text-primary" />
            {title}
          </DialogTitle>
        </DialogHeader>

        {errorMsg && (
          <div className="rounded-xl border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive font-medium">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-5 w-full rounded-xl bg-muted/60 p-1">
              <TabsTrigger value="basic" className="text-xs gap-1.5">
                <Building className="size-3.5" /> Institution
              </TabsTrigger>
              <TabsTrigger value="program" className="text-xs gap-1.5">
                <BookOpen className="size-3.5" /> Program & Thesis
              </TabsTrigger>
              <TabsTrigger value="performance" className="text-xs gap-1.5">
                <Award className="size-3.5" /> Performance & Honors
              </TabsTrigger>
              <TabsTrigger value="semesters" className="text-xs gap-1.5">
                <GraduationCap className="size-3.5" /> Semesters
              </TabsTrigger>
              <TabsTrigger value="attachments" className="text-xs gap-1.5">
                <Paperclip className="size-3.5" /> Documents
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: INSTITUTION & LEVEL */}
            <TabsContent value="basic" className="space-y-3 pt-3">
              <OrganizationSelectInput
                issuer={issuerSelect}
                setIssuer={setIssuerSelect}
                customIssuer={institution}
                setCustomIssuer={setInstitution}
                issuerLogo={institutionLogo}
                setIssuerLogo={setInstitutionLogo}
                label="University / Institution *"
                categoryFilter="UNIVERSITY_COLLEGE"
                onOrganizationSelect={({ country: c, city: ct, websiteUrl: web }) => {
                  if (c) setCountry(c);
                  if (ct) setCity(ct);
                  if (web) setWebsite(web);
                }}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Education Level *
                  </label>
                  <Select
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    options={educationLevelOptions}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Country *
                  </label>
                  <Input
                    placeholder="e.g. United States / Bangladesh"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    City / Location
                  </label>
                  <Input
                    placeholder="e.g. Dhaka, Bangladesh"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Institution Website
                  </label>
                  <Input
                    placeholder="https://stanford.edu"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
              </div>
            </TabsContent>

            {/* TAB 2: PROGRAM & DATES */}
            <TabsContent value="program" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Degree / Program Name *
                  </label>
                  <Input
                    placeholder="e.g. Bachelor of Science in Computer Science"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Major</label>
                  <Input
                    placeholder="e.g. Artificial Intelligence"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Department
                  </label>
                  <Input
                    placeholder="e.g. Computer Science"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Faculty
                  </label>
                  <Input
                    placeholder="e.g. School of Engineering"
                    value={faculty}
                    onChange={(e) => setFaculty(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Minor</label>
                  <Input
                    placeholder="e.g. Mathematics"
                    value={minor}
                    onChange={(e) => setMinor(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Start Date *
                  </label>
                  <Input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    End Date
                  </label>
                  <Input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Expected Graduation
                  </label>
                  <Input
                    type="date"
                    value={expectedGraduation}
                    onChange={(e) => setExpectedGraduation(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Current Status
                  </label>
                  <Select
                    value={currentStatus}
                    onChange={(e) => setCurrentStatus(e.target.value)}
                    options={statusOptions}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Student ID
                  </label>
                  <Input
                    placeholder="e.g. 10928374"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Registration No.
                  </label>
                  <Input
                    placeholder="e.g. REG-2022-901"
                    value={registrationNumber}
                    onChange={(e) => setRegistrationNumber(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-border/40">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 flex items-center gap-1.5">
                    <BookOpen className="size-3.5 text-primary" /> Thesis / Dissertation Title (Optional)
                  </label>
                  <Input
                    placeholder="e.g. Generative Agent Architectures for Autonomous Decision Systems"
                    value={thesisTitle}
                    onChange={(e) => setThesisTitle(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 flex items-center gap-1.5">
                    <Award className="size-3.5 text-amber-500" /> Academic Honors & Distinction
                  </label>
                  <Input
                    placeholder="e.g. Summa Cum Laude, Dean's Honor Roll, First Class First"
                    value={academicHonors}
                    onChange={(e) => setAcademicHonors(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="graduated-check"
                  checked={graduated}
                  onChange={(e) => setGraduated(e.target.checked)}
                  className="size-4 rounded border-border text-primary"
                />
                <label htmlFor="graduated-check" className="text-xs font-semibold cursor-pointer">
                  Official Graduated Status Confirmed
                </label>
              </div>
            </TabsContent>

            {/* TAB 3: PERFORMANCE & METADATA */}
            <TabsContent value="performance" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">CGPA</label>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="3.85"
                    value={cgpa}
                    onChange={(e) => setCgpa(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Scale</label>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="4.0"
                    value={scale}
                    onChange={(e) => setScale(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Total Credits
                  </label>
                  <Input
                    type="number"
                    step="0.5"
                    placeholder="120"
                    value={credits}
                    onChange={(e) => setCredits(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Language
                  </label>
                  <Input
                    placeholder="English"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  />
                </div>
              </div>

              {cgpa && (
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                    <Award className="size-4 text-amber-500 shrink-0" />
                    <span>Calculated Result Honor: {
                      (() => {
                        const num = parseFloat(cgpa);
                        const sc = parseFloat(scale) || 4.0;
                        const r = !isNaN(num) && sc > 0 ? num / sc : 0;
                        if (r >= 0.9) return "First Class with Distinction (Honors) 🌟";
                        if (r >= 0.8) return "First Class Honours ⭐";
                        if (r >= 0.7) return "Second Class (Upper Division) 🎓";
                        if (r >= 0.6) return "Second Class (Lower Division)";
                        return "Completed / Valid Record";
                      })()
                    }</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-foreground">
                    {cgpa} / {scale || "4.0"} CGPA
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Verification Status
                  </label>
                  <Select
                    value={verificationStatus}
                    onChange={(e) => setVerificationStatus(e.target.value)}
                    options={verificationOptions}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Visibility
                  </label>
                  <Select
                    value={visibility}
                    onChange={(e) => setVisibility(e.target.value)}
                    options={visibilityOptions}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Academic Advisor
                  </label>
                  <Input
                    placeholder="Prof. John Doe"
                    value={advisor}
                    onChange={(e) => setAdvisor(e.target.value)}
                  />
                </div>
              </div>

              {/* INTERACTIVE ACHIEVEMENTS & AWARDS PILL CHIPS */}
              <div className="space-y-2 pt-1 border-t border-border/40">
                <label className="text-xs font-semibold text-foreground block">
                  Academic Achievements & Awards (Pill Chips)
                </label>
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Type an achievement (e.g. Dean's Honor Roll 2022) and press Add"
                    value={newAchievement}
                    onChange={(e) => setNewAchievement(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        if (newAchievement.trim()) {
                          setAchievements((prev) => [...prev, newAchievement.trim()]);
                          setNewAchievement("");
                        }
                      }
                    }}
                    className="text-xs"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (newAchievement.trim()) {
                        setAchievements((prev) => [...prev, newAchievement.trim()]);
                        setNewAchievement("");
                      }
                    }}
                    className="h-9 px-3 text-xs shrink-0 gap-1"
                  >
                    <Plus className="size-3.5" /> Add
                  </Button>
                </div>
                {achievements.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {achievements.map((ach, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary border border-primary/20"
                      >
                        <Award className="size-3 text-amber-500" />
                        {ach}
                        <button
                          type="button"
                          onClick={() => setAchievements((prev) => prev.filter((_, i) => i !== idx))}
                          className="hover:text-destructive text-muted-foreground ml-1 font-bold"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Description / Overview
                </label>
                <textarea
                  rows={2}
                  className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:ring-1 focus:ring-primary"
                  placeholder="Summary of thesis, curriculum focus, or honor awards..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </TabsContent>

            {/* TAB 4: SEMESTERS & COURSES */}
            <TabsContent value="semesters" className="space-y-4 pt-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Semester & Course Results
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Add term breakdowns and individual courses
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleAddSemester}
                  className="h-8 text-xs gap-1"
                >
                  <Plus className="size-3.5" /> Add Semester
                </Button>
              </div>

              {semesters.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
                  No semesters added yet. Click "Add Semester" to detail your term results.
                </div>
              ) : (
                <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                  {semesters.map((sem, sIdx) => (
                    <div
                      key={sIdx}
                      className="rounded-xl border border-border/80 bg-muted/30 p-3 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Input
                          className="h-8 text-xs font-bold w-1/3"
                          value={sem.semesterName}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSemesters((prev) =>
                              prev.map((s, i) => (i === sIdx ? { ...s, semesterName: val } : s))
                            );
                          }}
                        />
                        <Input
                          className="h-8 text-xs w-1/4"
                          placeholder="Academic Year (e.g. 2024)"
                          value={sem.academicYear}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSemesters((prev) =>
                              prev.map((s, i) => (i === sIdx ? { ...s, academicYear: val } : s))
                            );
                          }}
                        />
                        <Input
                          type="number"
                          step="0.01"
                          className="h-8 text-xs w-20"
                          placeholder="CGPA"
                          value={sem.cgpa || ""}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value) || 0;
                            setSemesters((prev) =>
                              prev.map((s, i) => (i === sIdx ? { ...s, cgpa: val } : s))
                            );
                          }}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveSemester(sIdx)}
                          className="size-8 text-destructive"
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </div>

                      {/* Course List inside Semester */}
                      <div className="pl-3 border-l-2 border-primary/40 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-muted-foreground">
                          <span>Courses ({sem.courses?.length || 0})</span>
                          <button
                            type="button"
                            onClick={() => handleAddCourseToSemester(sIdx)}
                            className="text-primary hover:underline"
                          >
                            + Add Course
                          </button>
                        </div>

                        {sem.courses?.map((c: any, cIdx: number) => (
                          <div key={cIdx} className="flex items-center gap-2">
                            <Input
                              className="h-7 text-xs w-24"
                              placeholder="Code"
                              value={c.courseCode}
                              onChange={(e) => {
                                const val = e.target.value;
                                setSemesters((prev) =>
                                  prev.map((s, i) =>
                                    i === sIdx
                                      ? {
                                          ...s,
                                          courses: s.courses.map((crs: any, ci: number) =>
                                            ci === cIdx ? { ...crs, courseCode: val } : crs
                                          ),
                                        }
                                      : s
                                  )
                                );
                              }}
                            />
                            <Input
                              className="h-7 text-xs flex-1"
                              placeholder="Course Title"
                              value={c.courseName}
                              onChange={(e) => {
                                const val = e.target.value;
                                setSemesters((prev) =>
                                  prev.map((s, i) =>
                                    i === sIdx
                                      ? {
                                          ...s,
                                          courses: s.courses.map((crs: any, ci: number) =>
                                            ci === cIdx ? { ...crs, courseName: val } : crs
                                          ),
                                        }
                                      : s
                                  )
                                );
                              }}
                            />
                            <Input
                              type="number"
                              className="h-7 text-xs w-16"
                              placeholder="Credit"
                              value={c.credit}
                              onChange={(e) => {
                                const val = parseFloat(e.target.value) || 0;
                                setSemesters((prev) =>
                                  prev.map((s, i) =>
                                    i === sIdx
                                      ? {
                                          ...s,
                                          courses: s.courses.map((crs: any, ci: number) =>
                                            ci === cIdx ? { ...crs, credit: val } : crs
                                          ),
                                        }
                                      : s
                                  )
                                );
                              }}
                            />
                            <Input
                              className="h-7 text-xs w-16"
                              placeholder="Grade"
                              value={c.grade}
                              onChange={(e) => {
                                const val = e.target.value;
                                setSemesters((prev) =>
                                  prev.map((s, i) =>
                                    i === sIdx
                                      ? {
                                          ...s,
                                          courses: s.courses.map((crs: any, ci: number) =>
                                            ci === cIdx ? { ...crs, grade: val } : crs
                                          ),
                                        }
                                      : s
                                  )
                                );
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => handleRemoveCourseFromSemester(sIdx, cIdx)}
                              className="text-muted-foreground hover:text-destructive p-1"
                            >
                              <Trash2 className="size-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* TAB 5: ATTACHMENTS */}
            <TabsContent value="attachments" className="space-y-4 pt-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Document Evidence & Scanned Transcripts
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Upload official university scanned transcript PDFs, diplomas, and letters
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <label className="h-8 text-xs font-bold gap-1.5 px-3 rounded-xl border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 cursor-pointer inline-flex items-center">
                    <Paperclip className="size-3.5" /> Upload Scan File
                    <input
                      type="file"
                      accept=".pdf,image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          try {
                            const uploadData = new FormData();
                            uploadData.append("file", file);
                            uploadData.append("category", "academic");
                            const res = await fetch("/api/storage/upload", {
                              method: "POST",
                              body: uploadData,
                            });
                            const result = await res.json();
                            const uploadedUrl = result.url || result.fileUrl || URL.createObjectURL(file);

                            setAttachments((prev) => [
                              ...prev,
                              {
                                id: `att-${Date.now()}`,
                                title: `Official Scanned Transcript (${file.name})`,
                                category: "TRANSCRIPT_PDF",
                                fileUrl: uploadedUrl,
                                fileName: file.name,
                                fileType: file.type || "application/pdf",
                                fileSize: file.size,
                              },
                            ]);
                          } catch (err) {
                            console.error("Attachment upload failed:", err);
                          }
                        }
                      }}
                    />
                  </label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleAddAttachment}
                    className="h-8 text-xs gap-1"
                  >
                    <Plus className="size-3.5" /> Add Link
                  </Button>
                </div>
              </div>

              {attachments.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
                  No attachments linked yet. Click "Add Document" to link transcripts or certificates.
                </div>
              ) : (
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {attachments.map((att, aIdx) => (
                    <div
                      key={aIdx}
                      className="rounded-xl border border-border/80 bg-card p-3 space-y-2"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <Input
                          className="h-8 text-xs font-semibold"
                          placeholder="Document Title"
                          value={att.title}
                          onChange={(e) => {
                            const val = e.target.value;
                            setAttachments((prev) =>
                              prev.map((a, i) => (i === aIdx ? { ...a, title: val } : a))
                            );
                          }}
                        />
                        <Select
                          value={att.category}
                          onChange={(e) => {
                            const val = e.target.value;
                            setAttachments((prev) =>
                              prev.map((a, i) => (i === aIdx ? { ...a, category: val } : a))
                            );
                          }}
                          options={attachmentCategoryOptions}
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Input
                          className="h-8 text-xs flex-1"
                          placeholder="File URL (https://...)"
                          value={att.fileUrl}
                          onChange={(e) => {
                            const val = e.target.value;
                            setAttachments((prev) =>
                              prev.map((a, i) => (i === aIdx ? { ...a, fileUrl: val } : a))
                            );
                          }}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveAttachment(aIdx)}
                          className="size-8 text-destructive shrink-0"
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>

          <DialogFooter className="pt-4 border-t border-border/60">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
              {isSubmitting ? "Saving..." : "Save Record"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
