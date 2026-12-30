import { useState } from "react";
import { submitForm } from "./mailerlite.js";
import { trackEvent } from "./analytics.js";
import { useBotGuard } from "./botGuard.jsx";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

// Shared newsletter subscribe logic — saves to the CMS "subscribers" and MailerLite
// through our server, and notifies via Web3Forms (same service as the contact form).
export function useNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const guard = useBotGuard();

  const subscribe = async (e) => {
    e.preventDefault();
    if (status === "sending" || !email) return;
    setStatus("sending");

    // Bots get the normal "sent" state but nothing is saved or sent.
    if (guard.isBot()) {
      setStatus("sent");
      setEmail("");
      setTimeout(() => setStatus("idle"), 4000);
      return;
    }

    // 1) Our server saves it to the CMS and adds it to the MailerLite "Monastery Newsletter" group
    const result = await submitForm({ email, source: "newsletter" });
    if (result !== "sent") {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
      return;
    }

    // 2) E-mail notice via Web3Forms (if its key is set)
    try {
      if (WEB3FORMS_KEY) {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: "New newsletter subscriber",
            from_name: "Monastery Website",
            email,
            message: `New subscriber: ${email}`,
          }),
        });
      }
    } catch (err) {
      console.warn("web3forms:", err?.message);
    }

    trackEvent("sign_up", { method: "newsletter" });
    setStatus("sent");
    setEmail("");
    guard.reset();
    setTimeout(() => setStatus("idle"), 4000);
  };

  return { email, setEmail, status, subscribe, honeypot: guard.field };
}
