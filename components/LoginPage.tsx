"use client";

import { Eye, EyeOff } from "lucide-react";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  function continueToDashboard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => router.push("/dashboard"), 450);
  }

  return (
    <main className="login-page">
      <section className="login-panel" aria-label="ROBINBANK demo sign in">
        <a className="login-brand" href="/" aria-label="Back to ROBINBANK home">
          <img src="/robinbank-logo.png" alt="" />
          <span>ROBINBANK</span>
        </a>
        <p className="demo-badge">DEMO ACCESS</p>
        <h1>Sign in to ROBINBANK</h1>
        <p className="login-intro">Enter any details to preview the platform dashboard.</p>

        <form onSubmit={continueToDashboard}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="Enter your email address" autoComplete="email" />

          <label htmlFor="password">Password</label>
          <div className="password-input">
            <input id="password" type={showPassword ? "text" : "password"} placeholder="Enter your password" autoComplete="current-password" />
            <button type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? "Hide password" : "Show password"}>
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <button className="forgot-link" type="button">Forgot password?</button>
          <button className="continue-button" type="submit" disabled={loading}>{loading ? "Opening dashboard…" : "Continue"}</button>
        </form>

        <div className="login-divider"><span>OR</span></div>
        <button className="sso-button" type="button" onClick={() => router.push("/dashboard")}>Continue with SSO</button>
        <p className="login-note">This is a visual product demo. No account is created and credentials are not stored.</p>
      </section>
    </main>
  );
}
