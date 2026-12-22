"use client";
import { useState } from "react";
import { waiverFor } from "@/lib/waiver";

type Status = "idle" | "submitting" | "success" | "error";
type Category = "" | "adult" | "minor";

const inputClass =
  "w-full bg-grit-grey border border-grit-grey/80 text-grit-white font-body text-sm px-4 py-3 outline-none focus:border-grit-orange transition-colors placeholder:text-grit-muted disabled:opacity-50";
const labelClass =
  "font-body text-grit-sand text-xs tracking-widest uppercase block mb-2";

export default function WaiverForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [category, setCategory] = useState<Category>("");
  const [signerName, setSignerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [participantName, setParticipantName] = useState("");
  const [participantAge, setParticipantAge] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [signedFor, setSignedFor] = useState("");

  const isSubmitting = status === "submitting";
  const complete =
    !!category &&
    accepted &&
    !!signerName.trim() &&
    !!phone.trim() &&
    (category === "adult" ||
      (!!participantName.trim() && !!participantAge.trim()));

  function resetForNextRider() {
    // Keep phone and email: families often sign several forms on one phone.
    setCategory("");
    setSignerName("");
    setParticipantName("");
    setParticipantAge("");
    setAccepted(false);
    setErrorMsg("");
    setStatus("idle");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!complete) return;
    setStatus("submitting");
    setErrorMsg("");

    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/waiver", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ageCategory: category,
          signerName,
          phone,
          email,
          participantName,
          participantAge,
          accepted,
          website: fd.get("website") ?? "",
        }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(
          (json as { error?: string }).error ??
            "Something went wrong. Please try again.",
        );
      }
      setSignedFor(category === "minor" ? participantName : signerName);
      setStatus("success");
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-grit-orange/50 bg-grit-grey p-10 text-center">
        <p className="font-body text-grit-orange text-xs tracking-widest uppercase mb-4">
          Waiver Signed
        </p>
        <h3 className="font-display text-grit-white text-4xl leading-none mb-4">
          {signedFor.split(" ")[0]} is good to ride.
        </h3>
        <p className="font-body text-grit-white/60 text-sm leading-relaxed max-w-sm mx-auto mb-8">
          Your signed waiver has been sent to the GRIT team. Every rider needs
          their own form, so sign one for each person riding.
        </p>
        <button
          type="button"
          onClick={resetForNextRider}
          className="grit-btn font-body font-semibold text-sm px-8 py-4 inline-block"
        >
          Sign for Another Rider
        </button>
      </div>
    );
  }

  const waiver = category ? waiverFor(category) : null;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot, hidden from people */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div>
        <p className={labelClass}>
          Who is riding? <span className="text-grit-orange">*</span>
        </p>
        <div className="space-y-2">
          {(
            [
              ["adult", "I'm 18 or older and signing for myself"],
              [
                "minor",
                "I'm a parent/guardian signing for a rider under 18",
              ],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="flex items-start gap-3 cursor-pointer">
              <input
                type="radio"
                name="ageCategory"
                value={value}
                checked={category === value}
                onChange={() => {
                  setCategory(value);
                  setAccepted(false);
                }}
                disabled={isSubmitting}
                className="mt-1 accent-grit-orange"
              />
              <span className="font-body text-grit-white/70 text-sm leading-relaxed">
                {label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {waiver && (
        <>
          <div>
            <p className="font-body text-grit-sand text-xs tracking-widest uppercase mb-2">
              {waiver.title}
            </p>
            <div className="border border-grit-orange/40 bg-grit-grey p-4 max-h-72 overflow-y-auto">
              <p className="font-body text-grit-white/70 text-sm leading-relaxed">
                {waiver.text}
              </p>
            </div>
          </div>

          {category === "minor" && (
            <>
              <div>
                <label className={labelClass}>
                  Rider&apos;s Full Name <span className="text-grit-orange">*</span>
                </label>
                <input
                  type="text"
                  value={participantName}
                  onChange={(e) => setParticipantName(e.target.value)}
                  placeholder="Child's full name"
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  Rider&apos;s Age <span className="text-grit-orange">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="17"
                  value={participantAge}
                  onChange={(e) => setParticipantAge(e.target.value)}
                  placeholder="e.g. 15"
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>
            </>
          )}

          <div>
            <label className={labelClass}>
              {category === "minor"
                ? "Parent/Guardian Phone"
                : "Phone Number"}{" "}
              <span className="text-grit-orange">*</span>
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 080XXXXXXXX"
              disabled={isSubmitting}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              Email <span className="text-grit-muted">(optional)</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              disabled={isSubmitting}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              {category === "minor"
                ? "Parent/Guardian Full Legal Name (Signature)"
                : "Your Full Legal Name (Signature)"}{" "}
              <span className="text-grit-orange">*</span>
            </label>
            <input
              type="text"
              value={signerName}
              onChange={(e) => setSignerName(e.target.value)}
              placeholder="Type your full name to sign"
              disabled={isSubmitting}
              className={`${inputClass} italic`}
            />
            <p className="font-body text-grit-muted text-xs mt-1">
              Typing your name here is your electronic signature on the form
              above.
            </p>
          </div>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              disabled={isSubmitting}
              className="mt-1 accent-grit-orange"
            />
            <span className="font-body text-grit-white/70 text-sm leading-relaxed">
              {category === "minor"
                ? "I have read and agree to the Waiver & Parent/Guardian Consent Form above on behalf of the rider named above."
                : "I have read and agree to the Waiver & Indemnity Form above."}
            </span>
          </label>

          {status === "error" && (
            <p className="font-body text-red-400 text-sm border border-red-400/30 bg-red-400/10 px-4 py-3">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting || !complete}
            className="grit-btn w-full font-body font-semibold text-sm py-4 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Signing..." : "Sign Waiver"}
          </button>
        </>
      )}
    </form>
  );
}
