type SignupEvent = "signup_started" | "signup_completed" | "trial_signup";

let tracker: Promise<void> | undefined;
const permitted = () => location.hostname === "portal.posinext.com"
  && document.cookie.split("; ").includes("posinext_analytics=yes");

/** Load the Hub's tracker on registration only, with consent shared by the public website. */
export function prepareSignupTracking(): void {
  if (tracker || !permitted()) return;
  tracker = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "/v1/website/tracker.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => { tracker = undefined; resolve(); };
    document.head.append(script);
  });
}

export function trackSignup(...events: SignupEvent[]): void {
  if (!permitted()) return;
  prepareSignupTracking();
  void tracker?.then(() => {
    for (const name of events) {
      document.dispatchEvent(new CustomEvent("posinext:analytics", { detail: { name, buttonName: "registration_form" } }));
    }
  });
}
