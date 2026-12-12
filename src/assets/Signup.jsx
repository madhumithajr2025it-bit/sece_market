import { useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from './api'

function Signup() {
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'buyer' })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    setStatus({ type: '', message: '' })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setStatus({ type: '', message: '' })
    try {
      const result = await apiRequest('/api/register', { method: 'POST', body: form })
      setStatus({ type: 'success', message: result.msg || 'Your account is ready. Sign in to continue.' })
      setForm({ username: '', email: '', password: '', role: 'buyer' })
    } catch (error) {
      setStatus({ type: 'error', message: error.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-aside">
        <p className="eyebrow">WELCOME TO THE MARKET</p>
        <h1>Make room<br />for <span>good things.</span></h1>
        <p>Join as a buyer to explore the catalog, or as a seller to start sharing your products.</p>
        <div className="auth-aside-tag">GOOD FINDS LIVE HERE <span>✳</span></div>
      </section>
      <section className="auth-card">
        <p className="eyebrow">CREATE YOUR ACCOUNT</p>
        <h2>Let’s get started.</h2>
        <p className="auth-subtitle">A few details and you’re in.</p>
        <form className="form-stack" onSubmit={handleSubmit}>
          <label>
            Username
            <input name="username" value={form.username} onChange={updateField} minLength="3" maxLength="30" pattern="[A-Za-z0-9_]+" placeholder="e.g. sam_sells" autoComplete="username" required />
            <small>3–30 letters, numbers or underscores.</small>
          </label>
          <label>
            Email address
            <input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" autoComplete="email" required />
          </label>
          <label>
            Password
            <input name="password" type="password" value={form.password} onChange={updateField} minLength="8" maxLength="72" pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,72}" placeholder="At least 8 characters" autoComplete="new-password" required />
            <small>Include an uppercase letter, a lowercase letter and a number.</small>
          </label>
          <label>
            I want to
            <select name="role" value={form.role} onChange={updateField}>
              <option value="buyer">Shop as a buyer</option>
              <option value="seller">Sell my products</option>
            </select>
          </label>
          {status.message && <p className={`form-message ${status.type}`} role="status">{status.message}</p>}
          <button className="button button-dark button-wide" type="submit" disabled={submitting}>
            {submitting ? 'Creating account…' : 'Create account'} <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </section>
    </div>
  )
}

export default Signup
