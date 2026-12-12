import { Link, NavLink } from 'react-router-dom'

function Header({ user, onLogout }) {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="SECE Market home">
        <span className="brand-mark">S</span>
        <span>SECE<span className="brand-light">Market</span></span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/products">Shop</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/support">Help</NavLink>
      </nav>
      <div className="header-actions">
        {user ? (
          <>
            <span className="user-badge">
              <span className="user-dot" />
              {user.role}
            </span>
            <button className="button button-outline button-small" onClick={onLogout} type="button">
              Sign out
            </button>
          </>
        ) : (
          <>
            <Link className="header-login" to="/login">Sign in</Link>
            <Link className="button button-dark button-small" to="/register">Create account</Link>
          </>
        )}
      </div>
    </header>
  )
}

export default Header
