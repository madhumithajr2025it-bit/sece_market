import { useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from './api'

function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [status, setStatus] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    setStatus('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setStatus('')
    try {
      const result = await apiRequest('/api/login', { method: 'POST', body: form })
      onLogin(result.token)
    } catch (error) {
      setStatus(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-aside auth-aside-login">
        <p className="eyebrow">GOOD TO HAVE YOU BACK</p>
        <h1>Your next<br /><span>good find awaits.</span></h1>
        <p>Sign in to browse the catalog and pick up where you left off.</p>
        <div className="auth-aside-tag">A LITTLE LOOK AROUND <span>✳</span></div>
      </section>
      <section className="auth-card login-card">
        <p className="eyebrow">WELCOME BACK</p>
        <h2>Sign in.</h2>
        <p className="auth-subtitle">Enter your account details below.</p>
        <form className="form-stack" onSubmit={handleSubmit}>
          <label>
            Email address
            <input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" autoComplete="email" required />
          </label>
          <label>
            Password
            <input name="password" type="password" value={form.password} onChange={updateField} placeholder="Your password" autoComplete="current-password" required />
          </label>
          {status && <p className="form-message error" role="alert">{status}</p>}
          <button className="button button-dark button-wide" type="submit" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'} <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="auth-switch">New around here? <Link to="/register">Create an account</Link></p>
      </section>
    </div>
  )
}

export default Login
