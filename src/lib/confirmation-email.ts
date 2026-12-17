export type EmailFailureReason = "not_configured" | "rejected" | "request_failed";

export type EmailResult =
  | { emailSent: true }
  | { emailSent: false; emailError: EmailFailureReason };

export function leadStatusMessage(result: { emailSent?: boolean; emailError?: EmailFailureReason }) {
  if (result.emailSent) return "Your details are saved. A confirmation email is on its way.";
  if (result.emailError === "not_configured") {
    return "Your details are saved. Email confirmation is not configured yet.";
  }
  return "Your details are saved, but we couldn't send the confirmation email.";
}
