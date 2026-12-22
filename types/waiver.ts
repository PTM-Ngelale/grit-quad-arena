export interface WaiverInput {
  ageCategory?: string;
  // Adult: the rider. Minor: the parent/guardian.
  signerName?: string;
  phone?: string;
  email?: string;
  participantName?: string;
  participantAge?: string | number;
  accepted?: boolean | string;
  // Honeypot: real visitors never see or fill this.
  website?: string;
}

export interface WaiverRequestMeta {
  ip: string | null;
  userAgent: string | null;
}

export interface WaiverSubmissionResult {
  success: boolean;
  message: string;
}
