import { Link } from 'react-router-dom'

function Support() {
  return (
    <div className="page-wrap inner-page">
      <section className="page-intro">
        <p className="eyebrow">HERE TO HELP</p>
        <h1>A few answers<br /><span>before you begin.</span></h1>
        <p>SECE Market keeps things simple. Here’s what you can do with your account today.</p>
      </section>
      <section className="support-list">
        <article>
          <span>01</span>
          <div><h2>How do I browse products?</h2><p>Create a buyer or seller account, then sign in to view the catalog.</p></div>
        </article>
        <article>
          <span>02</span>
          <div><h2>How can I list a product?</h2><p>Choose the seller role when registering. Once signed in, add products with a name, price and image URL.</p></div>
        </article>
        <article>
          <span>03</span>
          <div><h2>Can I edit another seller’s listing?</h2><p>No. Sellers can manage their own products; administrator accounts can manage any listing.</p></div>
        </article>
        <article>
          <span>04</span>
          <div><h2>Does the marketplace support checkout?</h2><p>Not yet. The current backend provides accounts and product catalog management, but no cart, orders or payment service.</p></div>
        </article>
      </section>
      <div className="about-cta">
        <div><p className="eyebrow">STILL WITH US?</p><h2>Start with a quick sign in.</h2></div>
        <Link className="button button-light" to="/login">Sign in <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  )
}

export default Support
