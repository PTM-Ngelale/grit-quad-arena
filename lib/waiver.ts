// Single source of the waiver wording. The /waiver page shows it, and the
// email sent to the arena quotes it word for word, so what the customer saw
// is what gets recorded. Bump WAIVER_VERSION whenever the wording changes.

export const WAIVER_VERSION = "2026-12-22";

export const ADULT_WAIVER_TITLE =
  "QUAD BIKING WAIVER & INDEMNITY FORM (Adult 18+)";
export const ADULT_WAIVER_TEXT = `Participant Acknowledgement of Risk. I understand that quad biking is a medium-risk sport that involves physical exertion, uneven terrain, and possible collisions or falls. I accept that injury, property damage, or loss may occur as part of normal participation. I confirm that: I am 18 years or older and participating voluntarily. I am fit and healthy to ride. I will follow all safety instructions and wear the required protective gear. I understand that the organisers cannot be held responsible for injuries, accidents, or damages arising during the activity. I accept all risks and indemnify Grit quad biking arena, its owners, and staff against all claims, costs, or legal fees resulting from my participation.`;

export const MINOR_WAIVER_TITLE =
  "GRIT QUAD BIKING WAIVER & PARENT/GUARDIAN CONSENT FORM (UNDER 18)";
export const MINOR_WAIVER_TEXT = `Acknowledgement of Risk (For Participants Under 18). I understand that quad biking is a medium-risk outdoor activity involving speed, uneven terrain, and the potential for injury or property damage. I agree to follow all safety instructions and wear protective equipment at all times. Parent/Guardian Consent. I, the undersigned parent/guardian of the participant named below: Confirm that I have read and understood the risks associated with quad biking. Consent to my child's participation at their own risk. Agree to release and indemnify Grit Quad Biking Arena, its staff, and owners from any liability, injury, damage, or costs that may arise from their participation. Accept full responsibility for their safety, conduct, and compliance with all rules during the activity.`;

export const WAIVER_NOTIFY_EMAIL = "gritarena@outlook.com";

export function waiverFor(category: "adult" | "minor") {
  return category === "adult"
    ? { title: ADULT_WAIVER_TITLE, text: ADULT_WAIVER_TEXT }
    : { title: MINOR_WAIVER_TITLE, text: MINOR_WAIVER_TEXT };
}

// Absolute site address, for links sent by email or WhatsApp. SITE_URL wins;
// on Vercel the production domain is exposed automatically.
export function siteUrl(): string {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export function waiverUrl(): string {
  return `${siteUrl()}/waiver`;
}
