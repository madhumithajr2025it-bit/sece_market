import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from './api'

const emptyProduct = { title: '', price: '', image: '' }

function ProductForm({ initialValue = emptyProduct, onSave, onCancel, saving, submitLabel }) {
  const [form, setForm] = useState(initialValue)

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSave({ title: form.title.trim(), price: Number(form.price), image: form.image.trim() })
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <label>Product name<input name="title" value={form.title} onChange={updateField} maxLength="200" required placeholder="A product name" /></label>
      <label>Price<input name="price" type="number" value={form.price} onChange={updateField} min="0" step="0.01" required placeholder="0.00" /></label>
      <label className="image-field">Image URL<input name="image" type="url" value={form.image} onChange={updateField} maxLength="2048" required placeholder="https://example.com/image.jpg" /></label>
      <div className="product-form-actions">
        {onCancel && <button className="button button-outline" type="button" onClick={onCancel}>Cancel</button>}
        <button className="button button-dark" type="submit" disabled={saving}>{saving ? 'Saving…' : submitLabel}</button>
      </div>
    </form>
  )
}

function Product({ token, user }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(Boolean(token))
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState('')
  const [saving, setSaving] = useState(false)
  const canSell = user?.role === 'seller' || user?.role === 'admin'

  useEffect(() => {
    if (!token) return undefined
    const controller = new AbortController()
    apiRequest('/products?maxlimit=100', { token, signal: controller.signal })
      .then(setProducts)
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') setError(requestError.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [token])

  async function saveProduct(productData) {
    setSaving(true)
    setError('')
    setNotice('')
    try {
      if (editingId) {
        const result = await apiRequest(`/product/${editingId}`, { token, method: 'PATCH', body: productData })
        setProducts((current) => current.map((item) => item._id === editingId ? result.product : item))
        setNotice(result.msg || 'Product updated.')
        setEditingId('')
      } else {
        const result = await apiRequest('/products', { token, method: 'POST', body: productData })
        setProducts((current) => [result.product, ...current])
        setNotice(result.msg || 'Product added.')
        setShowForm(false)
      }
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  async function deleteProduct(productId) {
    if (!window.confirm('Delete this product? This cannot be undone.')) return
    setError('')
    setNotice('')
    try {
      const result = await apiRequest(`/product/${productId}`, { token, method: 'DELETE' })
      setProducts((current) => current.filter((item) => item._id !== productId))
      setNotice(result.msg || 'Product deleted.')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  if (!user) {
    return (
      <section className="signed-out-state">
        <p className="eyebrow">THE MARKETPLACE</p>
        <h1>A good find is<br /><span>closer than you think.</span></h1>
        <p>Sign in to browse the catalog. New to SECE Market? Create a buyer or seller account to get started.</p>
        <div className="hero-actions">
          <Link className="button button-dark" to="/login">Sign in <span aria-hidden="true">→</span></Link>
          <Link className="text-link" to="/register">Create an account</Link>
        </div>
      </section>
    )
  }

  return (
    <div className="page-wrap catalog-page">
      <section className="catalog-heading">
        <div>
          <p className="eyebrow">THE SECE MARKET CATALOG</p>
          <h1>Find something <span>good.</span></h1>
          <p className="catalog-subtitle">{user.role === 'seller' ? 'Browse the catalog and manage your own listings.' : 'A little something for your everyday.'}</p>
        </div>
        {canSell && !showForm && !editingId && (
          <button className="button button-dark" type="button" onClick={() => { setShowForm(true); setNotice('') }}>
            <span aria-hidden="true">＋</span> Add a product
          </button>
        )}
      </section>

      {showForm && (
        <section className="editor-panel">
          <div className="editor-heading"><div><p className="eyebrow">YOUR SHOP</p><h2>Add a product</h2></div><button className="icon-button" type="button" onClick={() => setShowForm(false)} aria-label="Close form">×</button></div>
          <ProductForm onSave={saveProduct} onCancel={() => setShowForm(false)} saving={saving} submitLabel="Add product" />
        </section>
      )}

      {error && <p className="catalog-alert error" role="alert">{error}</p>}
      {notice && <p className="catalog-alert success" role="status">{notice}</p>}

      {loading ? (
        <div className="catalog-state"><span className="loading-dot" /> Loading products…</div>
      ) : products.length === 0 ? (
        <div className="empty-catalog">
          <span className="empty-mark">✳</span>
          <h2>No products just yet.</h2>
          <p>{canSell ? 'Add your first product and it will appear here.' : 'Check back soon for something new.'}</p>
          {canSell && <button className="button button-dark" onClick={() => setShowForm(true)} type="button">Add your first product</button>}
        </div>
      ) : (
        <section className="product-grid" aria-label="Available products">
          {products.map((item) => {
            const canManage = user.role === 'admin' || (user.role === 'seller' && String(item.sellerId) === user.id)
            return (
              <article className="product-card" key={item._id}>
                <div className="product-image">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="product-sparkle" aria-hidden="true">✳</span>
                </div>
                {editingId === item._id ? (
                  <div className="edit-product">
                    <ProductForm
                      initialValue={{ title: item.title, price: String(item.price), image: item.image }}
                      onSave={saveProduct}
                      onCancel={() => setEditingId('')}
                      saving={saving}
                      submitLabel="Save changes"
                    />
                  </div>
                ) : (
                  <div className="product-details">
                    <h2>{item.title}</h2>
                    <div className="product-card-bottom">
                      <p className="product-price">${Number(item.price).toFixed(2)}</p>
                      {canManage && (
                        <div className="product-actions">
                          <button className="text-button" type="button" onClick={() => { setEditingId(item._id); setShowForm(false); setNotice('') }}>Edit</button>
                          <button className="text-button delete-button" type="button" onClick={() => deleteProduct(item._id)}>Delete</button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </article>
            )
          })}
        </section>
      )}
      <p className="catalog-footnote">Showing up to 100 products from the SECE Market catalog.</p>
    </div>
  )
}

export default Product
