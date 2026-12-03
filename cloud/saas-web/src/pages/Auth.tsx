import { Check, CheckCircle2, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { account, ApiError, type PortalChecks, type ProductCode } from "../api";
import { CaptchaField, useCaptcha } from "../components/Captcha";
import { Notice } from "../components/Layout";
import { checkCode, checkLogin, checkNewPassword, checkSignup, PASSWORD_RULES, mobileDigits, toggleProduct, type FieldErrors, type LoginErrors, type SignupForm } from "../forms";
import { PRODUCT_COPY, PRODUCT_ORDER, productForType, productFromQuery, RESTAURANT_TYPES, restaurantTypeOf, type RestaurantType } from "../products";
import { Link, navigate, useLocation } from "../router";
import { useSession } from "../session";
import { prepareSignupTracking, trackSignup } from "../website-tracking";

function Field({ label, error, hint, children }: { label: string; error?: string | undefined; hint?: string; children: ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {error ? <small className="err">{error}</small> : hint ? <small>{hint}</small> : null}
    </label>
  );
}

/** Under a new-password box: each rule ticks green as the password meets it. */
export function PasswordRules({ password }: { password: string }) {
  return (
    <ul className="pw-rules" aria-label="Password needs">
      {PASSWORD_RULES.map((r) => {
        const met = r.ok(password);
        return <li key={r.label} className={met ? "met" : undefined}>{met ? <Check size={13} /> : <X size={13} />}{r.label}</li>;
      })}
    </ul>
  );
}

/** The photo beside the sign-in and sign-up forms (free Unsplash photos, kept in public/auth/). */
const PHOTOS = {
  signin: { src: "/auth/signin-owner.jpg", alt: "A restaurant owner standing in his dining room", position: "42% 100%" },
  register: { src: "/auth/register-bar.jpg", alt: "A warmly lit restaurant bar with bottles, glasses and a POS terminal on the counter", position: "50% 55%" },
} as const;

/**
 * frame="fit": photo (message at the bottom) and form in one card sized to the screen (sign in, forgot password).
 * frame="grow": the same card, but it grows with a long form and the page scrolls; message at the top (sign up).
 */
function AuthPage({ side, photo = "signin", frame = "fit", children }: { side: ReactNode; photo?: keyof typeof PHOTOS; frame?: "fit" | "grow"; children: ReactNode }) {
  const p = PHOTOS[photo];
  return (
    <div className="auth-frame-wrap">
      <div className={frame === "grow" ? "auth-frame auth-frame-grow" : "auth-frame"}>
        <a className="auth-close" href="https://posinext.com" aria-label="Close and go to posinext.com" title="Back to posinext.com"><X size={20} /></a>
        <div className={frame === "grow" ? "auth-side auth-photo" : "auth-side auth-photo auth-photo-bottom"}>
          <img src={p.src} alt={p.alt} style={{ objectPosition: p.position }} />
          <div className="auth-photo-text">{side}</div>
        </div>
        <div className="auth-frame-form">{children}</div>
      </div>
    </div>
  );
}

const message = (e: unknown) => (e instanceof ApiError ? e.message : "Something went wrong. Please try again.");

/** Mobile verification (cloud security check): the password or email code was right, now the SMS code. */
interface PhoneStep { pending: string; phone: string }
const phoneStepOf = (e: unknown): PhoneStep | null =>
  e instanceof ApiError && e.code === "PHONE_NOT_VERIFIED" ? { pending: String(e.details.pending ?? ""), phone: String(e.details.phone ?? "your mobile") } : null;

/** The customer website's security checks; null until known (or when the cloud is older and has none). */
function usePortalChecks(): PortalChecks | null {
  const [checks, setChecks] = useState<PortalChecks | null>(null);
  useEffect(() => { account.checks().then(setChecks, () => setChecks(null)); }, []);
  return checks;
}

/** The 6-digit SMS code that confirms the account's mobile number, then signs in. */
function VerifyPhone({ step, onDone }: { step: PhoneStep; onDone: () => void }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const bad = checkCode(code);
    if (bad) { setError(bad.replace("email", "SMS")); return; }
    setBusy(true); setError(null);
    try { await account.verifyPhone(step.pending, code.trim()); onDone(); } catch (err) { setError(message(err)); } finally { setBusy(false); }
  };
  const resend = async () => {
    setError(null);
    try { await account.resendPhone(step.pending); setInfo("We have sent a new code."); } catch (err) { setError(message(err)); }
  };
  return (
    <form className="stack" onSubmit={(e) => void submit(e)} noValidate>
      <div>
        <h2>Confirm your mobile</h2>
        <p className="muted">We sent a 6-digit code by SMS to <b>{step.phone}</b>. It works for 10 minutes.</p>
      </div>
      <Notice>{error}</Notice>
      <Notice kind="ok">{info}</Notice>
      <Field label="Code">
        <input className="input input-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} autoFocus
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} aria-label="6-digit code" />
      </Field>
      <button className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy ? "Checking…" : "Confirm mobile"}</button>
      <div className="links"><span className="muted">No SMS?</span><button type="button" className="btn btn-ghost" onClick={() => void resend()}>send a new code</button></div>
    </form>
  );
}

/** Sign in with a code: an SMS code to the account's confirmed mobile (cloud security check "OTP"). */
function CodeSignIn({ onDone, onPassword }: { onDone: () => void; onPassword: () => void }) {
  const captcha = useCaptcha();
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [captchaError, setCaptchaError] = useState<string | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const send = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!phone.trim()) { setError("Enter your mobile number."); return; }
    const pic = captcha.check();
    if (pic) { setCaptchaError(pic); return; }
    setBusy(true); setError(null);
    try { await account.sendSignInCode(phone.trim(), captcha.payload()); setSent(true); setCode(""); }
    catch (err) { if (err instanceof ApiError && err.code === "CAPTCHA_WRONG") setCaptchaError(err.message); else setError(message(err)); }
    finally { setBusy(false); void captcha.renew(); }
  };
  const signIn = async (e: FormEvent) => {
    e.preventDefault();
    const bad = checkCode(code);
    if (bad) { setError(bad.replace("email", "SMS")); return; }
    setBusy(true); setError(null);
    try { await account.signInWithCode(phone.trim(), code.trim()); onDone(); } catch (err) { setError(message(err)); } finally { setBusy(false); }
  };
  if (sent) {
    return (
      <form className="stack" onSubmit={(e) => void signIn(e)} noValidate>
        <div>
          <h2>Enter the code</h2>
          <p className="muted">If <b>{phone.trim()}</b> is the confirmed mobile of an account, a code is on its way by SMS.</p>
        </div>
        <Notice>{error}</Notice>
        <Field label="Code">
          <input className="input input-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} autoFocus
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} aria-label="6-digit code" />
        </Field>
        <button className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        <div className="links">
          <button type="button" className="btn btn-ghost" onClick={() => { setSent(false); setError(null); }}>Use another number</button>
          <button type="button" className="btn btn-ghost" onClick={onPassword}>Sign in with password</button>
        </div>
      </form>
    );
  }
  return (
    <form className="stack" onSubmit={(e) => void send(e)} noValidate>
      <div>
        <h2>Sign in with a code</h2>
        <p className="muted">We send a 6-digit code by SMS to your account&rsquo;s mobile number.</p>
      </div>
      <Notice>{error}</Notice>
      <Field label="Mobile"><input className="input" value={phone} onChange={(e) => setPhone(mobileDigits(e.target.value))} inputMode="numeric" autoComplete="tel-national" placeholder="9876543210" autoFocus /></Field>
      <CaptchaField captcha={captcha} error={captchaError} onType={() => setCaptchaError(undefined)} />
      <button className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy ? "Sending…" : "Send code"}</button>
      <div className="links"><button type="button" className="btn btn-ghost" onClick={onPassword}>Sign in with password</button></div>
    </form>
  );
}

/** The 6-digit email code: after sign-up, or when signing in before the email was confirmed. */
/**
 * `notice`: what the sign-in said (e.g. a new code could not be sent just now). `password`, when known (sign-up, sign-in),
 * fills in the "wrong email?" form, which needs it to prove the account is theirs.
 */
function VerifyCode({ email: first, notice, password = "", onDone, onPhone }: { email: string; notice?: string | null; password?: string; onDone: () => void; onPhone: (s: PhoneStep) => void }) {
  const [email, setEmail] = useState(first);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(notice ?? null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [changing, setChanging] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const bad = checkCode(code);
    if (bad) { setError(bad); return; }
    setBusy(true); setError(null);
    try { await account.verify(email, code.trim()); onDone(); } catch (err) { const ps = phoneStepOf(err); if (ps) onPhone(ps); else setError(message(err)); } finally { setBusy(false); }
  };
  const resend = async () => {
    setError(null); setInfo(null);
    try { await account.resend(email); setInfo("We have sent a new code."); } catch (err) { setError(message(err)); }
  };
  if (changing) {
    return <ChangeEmail email={email} password={password} onCancel={() => setChanging(false)}
      onDone={(next) => { setEmail(next); setCode(""); setError(null); setInfo(`We have sent a new code to ${next}.`); setChanging(false); }} />;
  }
  return (
    <form className="stack" onSubmit={(e) => void submit(e)} noValidate>
      <div>
        <h2>Check your email</h2>
        <p className="muted">We sent a 6-digit code to <b>{email}</b>. It works for 10 minutes.</p>
      </div>
      <Notice>{error}</Notice>
      <Notice kind="ok">{info}</Notice>
      <Field label="Code">
        <input className="input input-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} autoFocus
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} aria-label="6-digit code" />
      </Field>
      <button className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy ? "Checking…" : "Confirm email"}</button>
      <div className="links"><span className="muted">No email? Check spam, or</span><button type="button" className="btn btn-ghost" onClick={() => void resend()}>send a new code</button></div>
      <div className="links"><span className="muted">Wrong email address?</span><button type="button" className="btn btn-ghost" onClick={() => { setError(null); setInfo(null); setChanging(true); }}>Change it</button></div>
    </form>
  );
}

/** Correct the email before it is confirmed; the password proves the account is theirs. */
function ChangeEmail({ email, password: known, onDone, onCancel }: { email: string; password: string; onDone: (email: string) => void; onCancel: () => void }) {
  const [next, setNext] = useState("");
  const [password, setPassword] = useState(known);
  const [errors, setErrors] = useState<{ newEmail?: string | undefined; password?: string | undefined }>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const bad = { ...(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(next.trim()) ? {} : { newEmail: "Enter a valid email address." }), ...(password ? {} : { password: "Enter your password." }) };
    setErrors(bad); setError(null);
    if (Object.keys(bad).length) return;
    setBusy(true);
    try { onDone((await account.changeEmail(email, password, next.trim())).email); }
    catch (err) {
      if (err instanceof ApiError && Object.keys(err.fields).length) setErrors(err.fields as typeof errors);
      else if (err instanceof ApiError && err.code === "BAD_LOGIN") setErrors({ password: "The password is not right." });
      else setError(message(err));
    } finally { setBusy(false); }
  };
  return (
    <form className="stack" onSubmit={(e) => void submit(e)} noValidate>
      <div>
        <h2>Change your email</h2>
        <p className="muted">Your account was made with <b>{email}</b>. Enter the right address and we send the code there.</p>
      </div>
      <Notice>{error}</Notice>
      <Field label="New email" error={errors.newEmail}>
        <input className="input" type="email" autoComplete="email" value={next} autoFocus aria-invalid={!!errors.newEmail}
          onChange={(e) => { setNext(e.target.value); setErrors({ ...errors, newEmail: undefined }); }} />
      </Field>
      {known && !errors.password ? null : (
        <Field label="Password" error={errors.password} hint="The password you chose when you signed up.">
          <input className="input" type="password" autoComplete="current-password" value={password} aria-invalid={!!errors.password}
            onChange={(e) => { setPassword(e.target.value); setErrors({ ...errors, password: undefined }); }} />
        </Field>
      )}
      <button className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy ? "Sending…" : "Send the code there"}</button>
      <div className="links"><button type="button" className="btn btn-ghost" onClick={onCancel}>Back</button></div>
    </form>
  );
}

const TRIAL_POINTS = (
  <ul className="ticks">
    <li><CheckCircle2 size={16} />30 days free on your outlet&rsquo;s PC</li>
    <li><CheckCircle2 size={16} />Download the Windows app and its add-on</li>
    <li><CheckCircle2 size={16} />No card needed</li>
  </ul>
);

export function Register() {
  const { query } = useLocation();
  const { reload } = useSession();
  const first = productFromQuery(query.get("product"));
  const [form, setForm] = useState<SignupForm>({ businessName: "", name: "", email: "", phone: "", password: "", products: first ? [first] : [] });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [verifying, setVerifying] = useState<string | null>(null);
  const [type, setType] = useState<RestaurantType | null>(first === "fine_dine" ? "fine_dine" : null);
  const [phoneStep, setPhoneStep] = useState<PhoneStep | null>(null);
  const captcha = useCaptcha();
  const started = useRef(false);
  const completed = useRef(false);
  useEffect(prepareSignupTracking, []);
  const welcome = () => {
    if (!completed.current) {
      completed.current = true;
      trackSignup("signup_completed", "trial_signup");
    }
    return reload().then(() => navigate("/app?welcome=1"));
  };
  // typing in a field clears that field's message
  const clear = (k: keyof FieldErrors) => setErrors((prev) => { const { [k]: _gone, ...rest } = prev; return rest; });
  const set = (k: keyof Omit<SignupForm, "products">) => (e: { target: { value: string } }) => { setForm({ ...form, [k]: e.target.value }); clear(k); };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const pic = captcha.check();
    const bad: FieldErrors = { ...(type ? {} : { restaurantType: "Choose your restaurant type." }), ...checkSignup(form), ...(pic ? { captcha: pic } : {}) };
    setErrors(bad);
    if (Object.keys(bad).length) return;
    setBusy(true); setError(null);
    if (!started.current) {
      started.current = true;
      trackSignup("signup_started");
    }
    try {
      const r = await account.signup({ ...form, email: form.email.trim(), ...captcha.payload() });
      if (r.verify) setVerifying(r.email); else await welcome();
    } catch (err) {
      void captcha.renew(); // each picture is good for one try
      const ps = phoneStepOf(err); // email verification off, mobile verification on: the account is made, the SMS code is next
      if (ps) { setPhoneStep(ps); return; }
      if (err instanceof ApiError && Object.keys(err.fields).length) setErrors(err.fields as FieldErrors);
      setError(err instanceof ApiError && err.code === "EMAIL_TAKEN" ? null : message(err));
      if (err instanceof ApiError && err.code === "EMAIL_TAKEN") setErrors({ email: err.message });
    } finally { setBusy(false); }
  };

  const side = (
    <>
      <span className="kicker">Free trial</span>
      <h1>Start your <em>30-day</em> trial</h1>
      <p className="muted">Create your account, download the app, and sign in on your PC. That&rsquo;s it.</p>
      {TRIAL_POINTS}
    </>
  );

  if (phoneStep) return <AuthPage side={side} photo="register" frame="grow"><VerifyPhone step={phoneStep} onDone={welcome} /></AuthPage>;
  if (verifying) {
    return <AuthPage side={side} photo="register" frame="grow"><VerifyCode email={verifying} password={form.password} onDone={welcome} onPhone={setPhoneStep} /></AuthPage>;
  }
  return (
    <AuthPage side={side} photo="register" frame="grow">
      <form className="stack" onSubmit={(e) => void submit(e)} noValidate>
        <div>
          <h2>Create your account</h2>
          <p className="muted">Already have one? <Link to="/">Sign in</Link></p>
        </div>
        <Notice>{error}</Notice>
        <Field label="Restaurant type" error={errors.restaurantType}>
          <select className="input select" value={type ?? ""} aria-invalid={!!errors.restaurantType}
            onChange={(e) => {
              const t = restaurantTypeOf(e.target.value);
              setType(t);
              if (t) { setForm({ ...form, products: [productForType(t)] }); clear("products"); }
              clear("restaurantType");
            }}>
            <option value="" disabled>Choose your restaurant type</option>
            {RESTAURANT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </Field>
        <div className="field">
          <span>Your product</span>
          <div className="choice-grid" role="group" aria-label="Products">
            {PRODUCT_ORDER.map((code: ProductCode) => {
              const p = PRODUCT_COPY[code];
              const on = form.products.includes(code);
              return (
                <button key={code} type="button" className="choice" aria-pressed={on} onClick={() => { setForm({ ...form, products: toggleProduct(form.products, code) }); clear("products"); }}>
                  <span className="tick" aria-hidden>{on ? <Check size={14} strokeWidth={3} /> : null}</span>
                  <b>{p.name}</b>
                  <small>{p.app} · {p.addon.name}</small>
                </button>
              );
            })}
          </div>
          {errors.products ? <small className="err">{errors.products}</small> : <small>{type ? `${PRODUCT_COPY[productForType(type)].app} is picked for your restaurant type. Choose both if you run both kinds of outlet.` : "Choose one, or both if you run both kinds of outlet."}</small>}
        </div>
        <div className="divider" />
        <Field label="Business name" error={errors.businessName}><input className="input" value={form.businessName} onChange={set("businessName")} autoComplete="organization" aria-invalid={!!errors.businessName} /></Field>
        <div className="grid-2">
          <Field label="Your name" error={errors.name}><input className="input" value={form.name} onChange={set("name")} autoComplete="name" aria-invalid={!!errors.name} /></Field>
          <Field label="Mobile" error={errors.phone}><input className="input" value={form.phone} onChange={(e) => set("phone")({ target: { value: mobileDigits(e.target.value) } })} inputMode="numeric" autoComplete="tel-national" aria-invalid={!!errors.phone} /></Field>
        </div>
        <Field label="Email" error={errors.email}><input className="input" value={form.email} onChange={set("email")} type="email" autoComplete="email" aria-invalid={!!errors.email} /></Field>
        <Field label="Password" error={errors.password} hint="You also use it to sign in on your PC."><input className="input" value={form.password} onChange={set("password")} type="password" autoComplete="new-password" aria-invalid={!!errors.password} /><PasswordRules password={form.password} /></Field>
        <CaptchaField captcha={captcha} error={errors.captcha} onType={() => clear("captcha")} />
        <button className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy ? "Creating…" : "Create account"}</button>
        <p className="muted small">One free trial per product for each business, PC and mobile number. After it you keep the Free plan: one PC, at no cost, for businesses billing up to ₹12 lakh a year.</p>
      </form>
    </AuthPage>
  );
}

export function Login() {
  const { reload } = useSession();
  const { query } = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<LoginErrors>({});
  const captcha = useCaptcha();
  const [busy, setBusy] = useState(false);
  const [verifying, setVerifying] = useState<string | null>(null);
  const [verifyNotice, setVerifyNotice] = useState<string | null>(null);
  const [phoneStep, setPhoneStep] = useState<PhoneStep | null>(null);
  const [withCode, setWithCode] = useState(false);
  const checks = usePortalChecks();
  const next = query.get("next")?.startsWith("/app") ? query.get("next")! : "/app";

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const pic = captcha.check();
    const bad: LoginErrors = { ...checkLogin(email, password), ...(pic ? { captcha: pic } : {}) };
    setErrors(bad);
    if (Object.keys(bad).length) { setError(null); return; }
    setBusy(true); setError(null);
    try {
      await account.login(email.trim(), password, captcha.payload());
      await reload();
      navigate(next);
    } catch (err) {
      void captcha.renew(); // each picture is good for one try
      const ps = phoneStepOf(err);
      if (ps) setPhoneStep(ps);
      else if (err instanceof ApiError && err.code === "CAPTCHA_WRONG") setErrors({ captcha: err.message });
      else if (err instanceof ApiError && err.code === "EMAIL_NOT_VERIFIED") {
        // sent: false when no fresh code went out (email not working, or the hourly limit): the code screen says why
        setVerifyNotice(err.details.sent === false ? err.message : null);
        setVerifying(String(err.details.email ?? email.trim().toLowerCase()));
      }
      else setError(message(err));
    } finally { setBusy(false); }
  };

  const side = (
    <>
      <span className="kicker">Client area</span>
      <h1>Welcome <em>back</em></h1>
      <p className="muted">Downloads, licences, add-ons and support for your outlets.</p>
    </>
  );
  const done = () => void reload().then(() => navigate(next));
  if (phoneStep) return <AuthPage side={side}><VerifyPhone step={phoneStep} onDone={done} /></AuthPage>;
  if (verifying) return <AuthPage side={side}><VerifyCode email={verifying} notice={verifyNotice} password={password} onDone={done} onPhone={setPhoneStep} /></AuthPage>;
  if (withCode && checks?.otp) return <AuthPage side={side}><CodeSignIn onDone={done} onPassword={() => setWithCode(false)} /></AuthPage>;
  return (
    <AuthPage side={side}>
      <form className="stack" onSubmit={(e) => void submit(e)} noValidate>
        <div>
          <h2>Sign in</h2>
          <p className="muted">New here? <Link to="/register">Create an account</Link></p>
        </div>
        <Notice>{error}</Notice>
        <Field label="Email" error={errors.email}><input className="input" value={email} onChange={(e) => { setEmail(e.target.value); setErrors(({ email: _gone, ...rest }) => rest); }} type="email" autoComplete="email" autoFocus aria-invalid={!!errors.email} /></Field>
        <Field label="Password" error={errors.password}><input className="input" value={password} onChange={(e) => { setPassword(e.target.value); setErrors(({ password: _gone, ...rest }) => rest); }} type="password" autoComplete="current-password" aria-invalid={!!errors.password} /></Field>
        <CaptchaField captcha={captcha} error={errors.captcha} onType={() => setErrors(({ captcha: _gone, ...rest }) => rest)} />
        <button className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        <div className="links">
          <Link to="/forgot">Forgot your password?</Link>
          {checks?.otp ? <button type="button" className="btn btn-ghost" onClick={() => setWithCode(true)}>Sign in with a code instead</button> : null}
        </div>
      </form>
    </AuthPage>
  );
}

export function Forgot() {
  const { reload } = useSession();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [phoneStep, setPhoneStep] = useState<PhoneStep | null>(null);

  const ask = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { setError("Enter your email."); return; }
    setBusy(true); setError(null);
    try { await account.forgot(email.trim()); setSent(true); } catch (err) { setError(message(err)); } finally { setBusy(false); }
  };
  const reset = async (e: FormEvent) => {
    e.preventDefault();
    const weak = checkNewPassword(password);
    const bad = checkCode(code) ?? (weak ? `New password: ${weak}` : null);
    if (bad) { setError(bad); return; }
    setBusy(true); setError(null);
    try { await account.reset(email.trim(), code.trim(), password); await reload(); navigate("/app"); }
    catch (err) { const ps = phoneStepOf(err); if (ps) setPhoneStep(ps); else setError(message(err)); } // the password is changed; the mobile is next
    finally { setBusy(false); }
  };

  const side = (
    <>
      <span className="kicker">Password</span>
      <h1>Reset your <em>password</em></h1>
      <p className="muted">We email you a code. Every other sign-in is ended when the password changes.</p>
    </>
  );
  if (phoneStep) return <AuthPage side={side}><VerifyPhone step={phoneStep} onDone={() => void reload().then(() => navigate("/app"))} /></AuthPage>;
  return (
    <AuthPage side={side}>
      {!sent ? (
        <form className="stack" onSubmit={(e) => void ask(e)} noValidate>
          <h2>Forgot your password?</h2>
          <Notice>{error}</Notice>
          <Field label="Email"><input className="input" value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" autoFocus /></Field>
          <button className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy ? "Sending…" : "Email me a code"}</button>
          <div className="links"><Link to="/">Back to sign in</Link></div>
        </form>
      ) : (
        <form className="stack" onSubmit={(e) => void reset(e)} noValidate>
          <div>
            <h2>Enter the code</h2>
            <p className="muted">If <b>{email.trim()}</b> has an account, a code is on its way.</p>
          </div>
          <Notice>{error}</Notice>
          <Field label="Code"><input className="input input-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} autoFocus /></Field>
          <Field label="New password"><input className="input" value={password} onChange={(e) => setPassword(e.target.value)} type="password" autoComplete="new-password" /><PasswordRules password={password} /></Field>
          <button className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy ? "Saving…" : "Set new password"}</button>
        </form>
      )}
    </AuthPage>
  );
}
