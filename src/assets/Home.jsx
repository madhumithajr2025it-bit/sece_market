import { Link } from 'react-router-dom'

function Home({ user }) {
  return (
    <div className="page-wrap">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> A marketplace made simple</div>
          <h1>Good finds.<br /><span>Good people.</span></h1>
          <p>Discover products from independent sellers, or bring your own ideas to a community ready to shop.</p>
          <div className="hero-actions">
            <Link className="button button-dark" to={user ? '/products' : '/register'}>
              {user ? 'Explore products' : 'Get started'} <span aria-hidden="true">→</span>
            </Link>
            <Link className="text-link" to="/about">How it works <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="hero-note">
            <span className="note-icon">✓</span>
            {user ? `You're signed in as a ${user.role}.` : 'One account for browsing and selling.'}
          </div>
        </div>
        <div className="hero-art" aria-label="Illustration of a shopping bag and products" role="img">
          <div className="art-glow" />
          <div className="art-sun" />
          <div className="art-plant art-plant-left"><i /><i /><i /><i /></div>
          <div className="art-box art-box-back"><span>SECE</span></div>
          <div className="art-bag"><div className="bag-handle" /><span>little<br />things.</span></div>
          <div className="art-box art-box-front"><span>made to<br />be found</span></div>
          <div className="art-plant art-plant-right"><i /><i /><i /></div>
          <div className="art-label">SHOP SMALL <span>✳</span> FIND YOUR THING</div>
        </div>
      </section>

      <section className="feature-strip" aria-label="Marketplace features">
        <div className="feature-item"><span className="feature-icon">01</span><div><strong>Thoughtful finds</strong><small>Explore a curated-feeling catalog</small></div></div>
        <div className="feature-item"><span className="feature-icon">02</span><div><strong>Independent sellers</strong><small>Real people, their own products</small></div></div>
        <div className="feature-item"><span className="feature-icon">03</span><div><strong>Easy to get started</strong><small>Sign in to browse or open a shop</small></div></div>
      </section>

      <section className="home-bottom">
        <div>
          <p className="eyebrow">YOUR NEXT STEP</p>
          <h2>{user?.role === 'seller' ? 'Ready to add something?' : 'There’s room for your kind of good.'}</h2>
        </div>
        <Link className="button button-light" to={user ? '/products' : '/register'}>
          {user ? 'Go to the marketplace' : 'Join the marketplace'} <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  )
}

export default Home
