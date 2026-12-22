import { Resend } from "resend";
import { getSupabaseAdmin } from "@/lib/supabase";
import {
  WAIVER_NOTIFY_EMAIL,
  WAIVER_VERSION,
  waiverFor,
} from "@/lib/waiver";
import type {
  WaiverInput,
  WaiverRequestMeta,
  WaiverSubmissionResult,
} from "@/types/waiver";

interface SignedWaiver {
  ageCategory: "adult" | "minor";
  signerName: string;
  phone: string;
  email: string;
  participantName: string;
  participantAge: number | null;
  signedAt: Date;
  ip: string | null;
  userAgent: string | null;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clip(value: unknown, max: number): string {
  return typeof value === "string" || typeof value === "number"
    ? String(value).trim().slice(0, max)
    : "";
}

function formatLagosTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    dateStyle: "full",
    timeStyle: "long",
  }).format(date);
}

function row(label: string, value: string): string {
  return `<tr><td style="padding:8px 0;color:#6B6B6B;font-size:13px;width:160px;vertical-align:top;">${label}</td><td style="padding:8px 0;font-size:13px;color:#F2EDE6;">${escapeHtml(value)}</td></tr>`;
}

function buildWaiverEmail(w: SignedWaiver): string {
  const { title, text } = waiverFor(w.ageCategory);
  const isMinor = w.ageCategory === "minor";
  const rows = [
    isMinor ? row("Participant", w.participantName) : "",
    isMinor ? row("Participant Age", String(w.participantAge ?? "")) : "",
    row(isMinor ? "Parent/Guardian" : "Rider", w.signerName),
    row("Phone", w.phone),
    w.email ? row("Email", w.email) : "",
    row("Signed", formatLagosTime(w.signedAt)),
    row("Signature", `Typed full name: ${w.signerName}`),
    w.ip ? row("IP Address", w.ip) : "",
    row("Waiver Version", WAIVER_VERSION),
  ].join("");

  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#0D0D0D;font-family:Inter,Arial,sans-serif;"><table width="100%" cellpadding="0" cellspacing="0" style="background:#0D0D0D;padding:40px 20px;"><tr><td align="center"><table width="560" cellpadding="0" cellspacing="0" style="background:#1A1A1A;border-top:3px solid #CC1111;"><tr><td style="padding:32px 40px 24px;"><p style="margin:0 0 4px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#CC1111;">Signed Waiver${isMinor ? " · Under 18" : ""}</p><h1 style="margin:0;font-size:28px;color:#F2EDE6;font-weight:800;">${escapeHtml(isMinor ? w.participantName : w.signerName)}</h1><p style="margin:6px 0 0;font-size:14px;color:#6B6B6B;">${escapeHtml(title)}</p></td></tr><tr><td style="padding:0 40px 24px;"><table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #2A2A2A;">${rows}</table></td></tr><tr><td style="padding:0 40px 32px;"><p style="margin:0 0 8px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#6B6B6B;">Text agreed to</p><p style="margin:0;padding:16px;border:1px solid #2A2A2A;font-size:13px;line-height:1.6;color:#F2EDE6;">${escapeHtml(text)}</p><p style="margin:12px 0 0;font-size:12px;color:#6B6B6B;">${escapeHtml(w.signerName)} ticked "I have read and agree" and typed their full name as an electronic signature${isMinor ? ` on behalf of ${escapeHtml(w.participantName)}` : ""}.</p></td></tr><tr><td style="padding:20px 40px;border-top:1px solid #2A2A2A;"><p style="margin:0;font-size:11px;color:#6B6B6B;">GRIT Quad Biking Arena · ${WAIVER_NOTIFY_EMAIL}</p></td></tr></table></td></tr></table></body></html>`;
}

export class WaiverService {
  validate(input: WaiverInput): { waiver?: SignedWaiver; error?: string } {
    const ageCategory = clip(input.ageCategory, 10);
    if (ageCategory !== "adult" && ageCategory !== "minor") {
      return { error: "Please choose whether the rider is 18+ or under 18." };
    }

    const accepted =
      input.accepted === true ||
      (typeof input.accepted === "string" &&
        ["on", "true", "yes"].includes(input.accepted.toLowerCase()));
    if (!accepted) {
      return { error: "Please read and accept the waiver." };
    }

    const signerName = clip(input.signerName, 120);
    const phone = clip(input.phone, 30);
    const email = clip(input.email, 200);
    if (signerName.length < 3 || !signerName.includes(" ")) {
      return { error: "Please type your full name (first and last) to sign." };
    }
    if (phone.replace(/\D/g, "").length < 7) {
      return { error: "Please enter a valid phone number." };
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { error: "Please enter a valid email address, or leave it empty." };
    }

    let participantName = "";
    let participantAge: number | null = null;
    if (ageCategory === "minor") {
      participantName = clip(input.participantName, 120);
      participantAge = Number(clip(input.participantAge, 3));
      if (participantName.length < 2) {
        return { error: "Please enter the rider's full name." };
      }
      if (
        !Number.isInteger(participantAge) ||
        participantAge < 1 ||
        participantAge > 17
      ) {
        return { error: "The rider's age must be between 1 and 17." };
      }
    }

    return {
      waiver: {
        ageCategory,
        signerName,
        phone,
        email,
        participantName,
        participantAge,
        signedAt: new Date(),
        ip: null,
        userAgent: null,
      },
    };
  }

  async submit(
    input: WaiverInput,
    meta: WaiverRequestMeta,
  ): Promise<WaiverSubmissionResult> {
    // Bots fill every field; pretend it worked and drop it.
    if (clip(input.website, 200)) {
      return { success: true, message: "Waiver signed" };
    }

    const { waiver, error } = this.validate(input);
    if (!waiver) return { success: false, message: error ?? "Invalid waiver" };
    waiver.ip = meta.ip;
    waiver.userAgent = meta.userAgent ? meta.userAgent.slice(0, 300) : null;

    const { title, text } = waiverFor(waiver.ageCategory);
    let stored = false;
    const supabase = getSupabaseAdmin();
    if (supabase) {
      const { error: insertError } = await supabase.from("waivers").insert({
        age_category: waiver.ageCategory,
        signer_name: waiver.signerName,
        phone: waiver.phone,
        email: waiver.email || null,
        participant_name: waiver.participantName || null,
        participant_age: waiver.participantAge,
        waiver_title: title,
        waiver_text: text,
        waiver_version: WAIVER_VERSION,
        signed_at: waiver.signedAt.toISOString(),
        ip_address: waiver.ip,
        user_agent: waiver.userAgent,
      });
      if (insertError) console.error("[waiver insert error]", insertError);
      else stored = true;
    }

    let emailed = false;
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const subject =
        waiver.ageCategory === "minor"
          ? `⚠ MINOR — Signed Waiver — ${waiver.participantName} (guardian: ${waiver.signerName})`
          : `Signed Waiver — ${waiver.signerName}`;
      const { error: sendError } = await resend.emails.send({
        from: "GRIT Arena Waivers <bookings@gritquad.com>",
        to: [WAIVER_NOTIFY_EMAIL],
        replyTo: waiver.email || undefined,
        subject,
        html: buildWaiverEmail(waiver),
      });
      if (sendError) console.error("[waiver email error]", sendError);
      else emailed = true;
    }

    if (!supabase && !process.env.RESEND_API_KEY) {
      console.log("[Waiver signed — no Supabase or Resend configured]", waiver);
      return { success: true, message: "Waiver signed" };
    }

    if (!stored && !emailed) {
      return {
        success: false,
        message: "We couldn't save your waiver. Please try again.",
      };
    }
    return { success: true, message: "Waiver signed" };
  }
}

export const waiverService = new WaiverService();
