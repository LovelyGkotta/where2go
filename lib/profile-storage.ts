import { defaultProfile, type PassportKey, type PlannerProfile, type ResidenceKey, type VisaKey } from "@/lib/mock-data";

const PROFILE_STORAGE_KEY = "where2go-planner-profile";

type StoredProfile = {
  residenceKey?: ResidenceKey;
  passportKeys?: PassportKey[];
  visaKeys?: VisaKey[];
  departureStyle?: string;
  preferenceNote?: string;
};

export function savePlannerProfile(profile: PlannerProfile) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
}

export function loadPlannerProfile(): PlannerProfile {
  if (typeof window === "undefined") {
    return defaultProfile;
  }

  const rawProfile = window.localStorage.getItem(PROFILE_STORAGE_KEY);
  if (!rawProfile) {
    return defaultProfile;
  }

  try {
    const parsedProfile = JSON.parse(rawProfile) as StoredProfile;

    return {
      residenceKey: parsedProfile.residenceKey ?? defaultProfile.residenceKey,
      passportKeys: parsedProfile.passportKeys?.length ? parsedProfile.passportKeys : defaultProfile.passportKeys,
      visaKeys: parsedProfile.visaKeys ?? defaultProfile.visaKeys,
      departureStyle: parsedProfile.departureStyle ?? defaultProfile.departureStyle,
      preferenceNote: parsedProfile.preferenceNote ?? defaultProfile.preferenceNote,
    };
  } catch {
    return defaultProfile;
  }
}
