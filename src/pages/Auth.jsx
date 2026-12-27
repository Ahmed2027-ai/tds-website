import { useState } from "react"
import { Navigate, useNavigate } from "react-router-dom"

import { useAuth } from "../context/AuthContext"
import { isSupabaseConfigured, supabase } from "../lib/supabase"

const ADMIN_EMAIL = "ahmedgarcad1@gmail.com"

const initialForm = {
  email: "",
  password: "",
}

export default function Auth() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  // AUTO REDIRECT
  if (isAuthenticated) {
    return <Navigate replace to="/admin" />
  }

  const handleChange = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setMessage("")
    setError("")
    setLoading(true)

    // SUPABASE CHECK
    if (!isSupabaseConfigured) {
      setError("Supabase is not configured yet.")
      setLoading(false)
      return
    }

    // ONLY YOUR EMAIL CAN LOGIN
    if (form.email !== ADMIN_EMAIL) {
      setError("Unauthorized account.")
      setLoading(false)
      return
    }

    // LOGIN
    const { error: signInError } =
      await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      })

    if (signInError) {
      setError(signInError.message)
      setLoading(false)
      return
    }

    setMessage("Login successful.")

    setTimeout(() => {
      navigate("/admin")
    }, 1000)

    setLoading(false)
  }

  return (
    <div className="section section--paper">
      <div className="page-shell">
        <section className="section-heading">
          <p className="eyebrow">AUTH</p>

          <h1 className="section-title">
            ADMIN LOGIN ACCESS
          </h1>

          <p className="section-lead">
            This page is restricted to authorized administrators only.
          </p>
        </section>

        <section className="two-column-panel">
          {/* LEFT CARD */}
          <article className="card">
            <h2 className="subsection-title">
              Admin Access Only
            </h2>

            <ul className="plain-list">
              <li>Secure Supabase authentication.</li>
              <li>Protected admin dashboard.</li>
              <li>Upload and manage documents.</li>
              <li>Manage projects and website content.</li>
              <li>Public users cannot register accounts.</li>
            </ul>
          </article>

          {/* RIGHT CARD */}
          <article className="card auth-page-card">
            <form
              className="auth-form"
              onSubmit={handleSubmit}
            >
              <label>
                <span>Email</span>

                <input
                  type="email"
                  placeholder="Admin email"
                  value={form.email}
                  onChange={(e) =>
                    handleChange("email", e.target.value)
                  }
                  required
                />
              </label>

              <label>
                <span>Password</span>

                <input
                  type="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={(e) =>
                    handleChange("password", e.target.value)
                  }
                  required
                />
              </label>

              <button
                className="nav-button"
                type="submit"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            {message && (
              <p className="feedback feedback--success">
                {message}
              </p>
            )}

            {error && (
              <p className="feedback feedback--error">
                {error}
              </p>
            )}
          </article>
        </section>
      </div>
    </div>
  )
}