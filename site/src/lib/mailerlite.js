import { looksLikeSpamEmail } from "./botGuard.jsx";

// The serverless endpoint on the Zangdok Palri 2028 Vercel project. It holds the MailerLite
// API key (Vajra Lotus Foundation account) and the only key that may write to the CMS inbox.
const ENDPOINT =
  import.meta.env.VITE_MAILERLITE_ENDPOINT || "https://zangdok-palri-2028.vercel.app/api/monastery-subscribe";

// Sends a public form: saved to the CMS inbox and added to MailerLite.
// source: "newsletter" | "contact" | "puja"; newsletter: true when the sender ticked the opt-in box.
// Returns "sent", "refused" (the server's checks or limits said no) or "failed" (not reachable).
export async function submitForm({ email, name, source, newsletter = false, puja, subject, message }) {
  try {
    const r = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        save: true, email, name, source, newsletter, puja, subject, message,
        language: localStorage.getItem("lang") || "EN",
      }),
    });
    if (r.ok) return "sent";
    return r.status >= 400 && r.status < 500 ? "refused" : "failed";
  } catch (err) {
    console.warn("form:", err?.message);
    return "failed";
  }
}

// CMS only: copies a stored subscriber to MailerLite, as the signed-in admin (no form limits).
// Returns true when MailerLite accepted the contact.
export async function addToMailerLite({ email, name, source, newsletter = false, puja }) {
  if (!email || looksLikeSpamEmail(email)) return false;
  try {
    const { auth } = await import("./firebase.js");
    const token = await auth?.currentUser?.getIdToken();
    const r = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ email, name, source, newsletter, puja, language: localStorage.getItem("lang") || "EN" }),
    });
    return r.ok;
  } catch (err) {
    console.warn("mailerlite:", err?.message);
    return false;
  }
}
