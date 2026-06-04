import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { api } from "../api/api.js";

export default function Login() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMode = searchParams.get("mode") === "signup" ? "signup" : "login";
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const isSignup = mode === "signup";
  const title = useMemo(() => (isSignup ? "Create your account" : "Welcome back"), [isSignup]);

  function switchMode(nextMode) {
    setMode(nextMode);
    setSearchParams({ mode: nextMode });
    setError("");
  }

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const payload = isSignup
        ? form
        : { email: form.email, password: form.password };
      const response = isSignup ? await api.signup(payload) : await api.login(payload);
      localStorage.setItem("miniShopToken", response.token);
      localStorage.setItem("miniShopUser", JSON.stringify(response.user));
      navigate("/dashboard");
    } catch (caughtError) {
      setError(caughtError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <div className="auth-copy">
          <span className="eyebrow">Account access</span>
          <h1>{title}</h1>
          <p>Login or sign up, then add the product name, price, and delivery date.</p>
        </div>

        <div className="auth-box">
          <div className="segmented-control">
            <button
              className={mode === "login" ? "active" : ""}
              onClick={() => switchMode("login")}
              type="button"
            >
              Login
            </button>
            <button
              className={mode === "signup" ? "active" : ""}
              onClick={() => switchMode("signup")}
              type="button"
            >
              Sign up
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <label>
                Name
                <input
                  name="name"
                  onChange={updateField}
                  placeholder="Your name"
                  required
                  type="text"
                  value={form.name}
                />
              </label>
            )}
            <label>
              Email
              <input
                name="email"
                onChange={updateField}
                placeholder="you@example.com"
                required
                type="email"
                value={form.email}
              />
            </label>
            <label>
              Password
              <input
                minLength={6}
                name="password"
                onChange={updateField}
                placeholder="At least 6 characters"
                required
                type="password"
                value={form.password}
              />
            </label>
            {error && <p className="form-error">{error}</p>}
            <button className="button primary full" disabled={isSubmitting} type="submit">
              {isSubmitting ? "Please wait..." : isSignup ? "Create account" : "Login"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
