import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="page-wrap inner-page">
      <section className="page-intro">
        <p className="eyebrow">ABOUT SECE MARKET</p>
        <h1>A small, simple place<br /><span>to find and share.</span></h1>
        <p>SECE Market brings buyers and independent sellers together around a straightforward product catalog.</p>
      </section>
      <section className="about-grid">
        <article className="info-card">
          <span className="info-number">01</span>
          <h2>For buyers</h2>
          <p>Create an account, sign in, and browse the available products in one place.</p>
        </article>
        <article className="info-card">
          <span className="info-number">02</span>
          <h2>For sellers</h2>
          <p>Register as a seller to add products and manage the products you own.</p>
        </article>
        <article className="info-card">
          <span className="info-number">03</span>
          <h2>Built with care</h2>
          <p>Accounts are authenticated with expiring tokens, and product changes respect seller ownership.</p>
        </article>
      </section>
      <div className="about-cta">
        <div><p className="eyebrow">COME ON IN</p><h2>Find your next favorite.</h2></div>
        <Link className="button button-dark" to="/register">Create an account <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  )
}

export default About
