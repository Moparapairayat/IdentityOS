"use client";

import { useState, useEffect } from "react";
import { Building2, Plus, Sparkles, Settings, Filter } from "lucide-react";
import { Select } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { getOrganizationsAction } from "../actions/organization-actions";
import { OrganizationManagerDialog } from "./organization-manager-dialog";

const PRESET_CERTIFIERS = [
  { value: "Google", label: "Google", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { value: "Microsoft", label: "Microsoft", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
  { value: "AWS", label: "Amazon Web Services (AWS)", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" },
  { value: "Cisco", label: "Cisco", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg" },
  { value: "IBM", label: "IBM", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" },
  { value: "Oracle", label: "Oracle", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg" },
  { value: "Meta", label: "Meta", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" },
  { value: "Coursera", label: "Coursera", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg" },
  { value: "edX", label: "edX", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8f/EdX_logo.svg" },
  { value: "Udemy", label: "Udemy", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Udemy_logo.svg" },
  { value: "DataCamp", label: "DataCamp", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0e/DataCamp_logo.svg" },
  { value: "LinkedIn Learning", label: "LinkedIn Learning", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" },
  { value: "Codecademy", label: "Codecademy", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Codecademy.svg" },
];

const PRESET_UNIVERSITIES = [
  { value: "BUET", label: "BUET (Bangladesh Univ of Engineering & Tech)", logoUrl: "https://upload.wikimedia.org/wikipedia/en/9/9f/BUET_LOGO.svg", country: "Bangladesh", city: "Dhaka", websiteUrl: "https://buet.ac.bd" },
  { value: "Daffodil International University", label: "Daffodil International University (DIU)", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Daffodil_International_University_Logo.svg", country: "Bangladesh", city: "Dhaka", websiteUrl: "https://daffodilvarsity.edu.bd" },
  { value: "University of Dhaka", label: "University of Dhaka (DU)", logoUrl: "https://upload.wikimedia.org/wikipedia/en/b/b2/University_of_Dhaka_logo.svg", country: "Bangladesh", city: "Dhaka", websiteUrl: "https://du.ac.bd" },
  { value: "North South University", label: "North South University (NSU)", logoUrl: "https://upload.wikimedia.org/wikipedia/en/d/d7/North_South_University_Monogram.svg", country: "Bangladesh", city: "Dhaka", websiteUrl: "https://northsouth.edu" },
  { value: "BRAC University", label: "BRAC University", logoUrl: "https://upload.wikimedia.org/wikipedia/en/2/23/BRAC_University_logo.svg", country: "Bangladesh", city: "Dhaka", websiteUrl: "https://bracu.ac.bd" },
  { value: "Stanford University", label: "Stanford University", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Seal_of_Leland_Stanford_Junior_University.svg", country: "United States", city: "Stanford, CA", websiteUrl: "https://stanford.edu" },
  { value: "MIT", label: "Massachusetts Institute of Technology (MIT)", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg", country: "United States", city: "Cambridge, MA", websiteUrl: "https://mit.edu" },
  { value: "Harvard University", label: "Harvard University", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/70/Harvard_University_logo.svg", country: "United States", city: "Cambridge, MA", websiteUrl: "https://harvard.edu" },
  { value: "University of Oxford", label: "University of Oxford", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Oxford-University-Circlet.svg", country: "United Kingdom", city: "Oxford", websiteUrl: "https://ox.ac.uk" },
];

interface OrganizationSelectInputProps {
  issuer: string;
  setIssuer: (val: string) => void;
  customIssuer: string;
  setCustomIssuer: (val: string) => void;
  issuerLogo: string;
  setIssuerLogo: (val: string) => void;
  label?: string;
  existingRecords?: any[];
  categoryFilter?: "UNIVERSITY_COLLEGE" | "CERTIFICATION" | "COMPANY_EMPLOYER" | "ALL";
  onOrganizationSelect?: (details: { country?: string; city?: string; websiteUrl?: string }) => void;
}

export function OrganizationSelectInput({
  issuer,
  setIssuer,
  customIssuer,
  setCustomIssuer,
  issuerLogo,
  setIssuerLogo,
  label = "Issuing Organization *",
  existingRecords = [],
  categoryFilter = "ALL",
  onOrganizationSelect,
}: OrganizationSelectInputProps) {
  const [userOrgs, setUserOrgs] = useState<any[]>([]);
  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const loadUserOrgs = async () => {
    try {
      const orgs = await getOrganizationsAction();
      setUserOrgs(orgs || []);
    } catch (err) {
      console.error("Failed to fetch user organizations", err);
    }
  };

  useEffect(() => {
    loadUserOrgs();
  }, []);

  // Filter User Orgs by Module Category
  const filteredUserOrgs = userOrgs.filter((o) => {
    if (showAll || categoryFilter === "ALL") return true;
    if (categoryFilter === "UNIVERSITY_COLLEGE") {
      return o.category === "UNIVERSITY_COLLEGE" || o.category === "OTHER";
    }
    if (categoryFilter === "CERTIFICATION") {
      return (
        o.category === "ONLINE_PLATFORM" ||
        o.category === "CERTIFICATION_BODY" ||
        o.category === "OTHER"
      );
    }
    if (categoryFilter === "COMPANY_EMPLOYER") {
      return o.category === "COMPANY_EMPLOYER" || o.category === "OTHER";
    }
    return true;
  });

  // Filter Presets by Module Category (excluding ones already present in DB userOrgs)
  const rawActivePresets =
    categoryFilter === "UNIVERSITY_COLLEGE"
      ? PRESET_UNIVERSITIES
      : categoryFilter === "CERTIFICATION"
      ? PRESET_CERTIFIERS
      : showAll
      ? [...PRESET_UNIVERSITIES, ...PRESET_CERTIFIERS]
      : PRESET_CERTIFIERS;

  const activePresets = rawActivePresets.filter(
    (p) =>
      !userOrgs.some((o) => {
        const oName = o.name.trim().toLowerCase();
        const pVal = p.value.trim().toLowerCase();
        const pLab = p.label.trim().toLowerCase();
        return (
          oName === pVal ||
          oName === pLab ||
          pLab.startsWith(oName) ||
          oName.startsWith(pVal)
        );
      })
  );

  // Build select options with deduplicated items
  const selectOptions = [
    ...filteredUserOrgs.map((o) => ({
      value: `user_org_${o.id}`,
      label: `${o.isVerified ? "⭐ " : ""}${o.name}${o.code ? ` (${o.code})` : ""}`,
      orgData: o,
    })),
    ...activePresets.map((p) => ({
      value: p.value,
      label: p.label,
      presetData: p,
    })),
    { value: "Custom Organization", label: "+ Custom / Other Organization" },
  ];

  // Handle select change
  const handleSelectChange = (val: string) => {
    setIssuer(val);

    if (val.startsWith("user_org_")) {
      const orgId = val.replace("user_org_", "");
      const found = userOrgs.find((o) => o.id === orgId);
      if (found) {
        setCustomIssuer(found.name);
        if (found.logoUrl) setIssuerLogo(found.logoUrl);
        if (onOrganizationSelect) {
          onOrganizationSelect({
            country: found.country || undefined,
            city: found.city || undefined,
            websiteUrl: found.websiteUrl || undefined,
          });
        }
      }
    } else if (val === "Custom Organization") {
      setCustomIssuer("");
      setIssuerLogo("");
    } else {
      const preset = activePresets.find((p) => p.value === val);
      if (preset) {
        setCustomIssuer("");
        if (preset.logoUrl) setIssuerLogo(preset.logoUrl);
        if (onOrganizationSelect) {
          onOrganizationSelect({
            country: (preset as any).country || undefined,
            city: (preset as any).city || undefined,
            websiteUrl: (preset as any).websiteUrl || undefined,
          });
        }
      }
    }
  };

  // Sync logo when custom name changes
  useEffect(() => {
    if (issuer === "Custom Organization" && customIssuer.trim()) {
      const matchOrg = userOrgs.find(
        (o) => o.name.trim().toLowerCase() === customIssuer.trim().toLowerCase()
      );
      if (matchOrg && matchOrg.logoUrl) {
        setIssuerLogo(matchOrg.logoUrl);
        return;
      }

      if (existingRecords.length > 0) {
        const matchRec = existingRecords.find(
          (r) =>
            (r.issuer || r.institution) &&
            (r.issuer || r.institution).trim().toLowerCase() === customIssuer.trim().toLowerCase() &&
            (r.issuerLogo || r.institutionLogo)
        );
        if (matchRec && (matchRec.issuerLogo || matchRec.institutionLogo)) {
          setIssuerLogo(matchRec.issuerLogo || matchRec.institutionLogo);
          return;
        }
      }
    }
  }, [customIssuer, issuer, userOrgs, existingRecords]);

  return (
    <>
      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-foreground block">
                {label}
              </label>
              <div className="flex items-center gap-2">
                {categoryFilter !== "ALL" && (
                  <button
                    type="button"
                    onClick={() => setShowAll((prev) => !prev)}
                    className="text-[10px] font-medium text-muted-foreground hover:text-foreground flex items-center gap-0.5"
                  >
                    <Filter className="size-2.5" />
                    {showAll ? "Filtered View" : "Show All"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsManagerOpen(true)}
                  className="text-[11px] font-semibold text-primary hover:underline flex items-center gap-1"
                >
                  <Settings className="size-3" /> Manage Orgs
                </button>
              </div>
            </div>
            <Select
              value={
                issuer.startsWith("user_org_")
                  ? issuer
                  : userOrgs.some((o) => o.name === issuer)
                  ? `user_org_${userOrgs.find((o) => o.name === issuer)?.id}`
                  : issuer
              }
              onChange={(e) => handleSelectChange(e.target.value)}
              options={selectOptions}
            />
          </div>

          {issuer === "Custom Organization" ? (
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">
                Specify Organization Name *
              </label>
              <Input
                placeholder="e.g. Programming Hero / DIU"
                value={customIssuer}
                onChange={(e) => setCustomIssuer(e.target.value)}
                required
              />
            </div>
          ) : null}
        </div>
      </div>

      <OrganizationManagerDialog
        isOpen={isManagerOpen}
        onClose={() => {
          setIsManagerOpen(false);
          loadUserOrgs();
        }}
        onSelectOrganization={(org) => {
          setIssuer("Custom Organization");
          setCustomIssuer(org.name);
          if (org.logoUrl) setIssuerLogo(org.logoUrl);
          loadUserOrgs();
        }}
      />
    </>
  );
}
