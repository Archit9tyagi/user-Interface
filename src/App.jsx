import { useState, useEffect, useCallback } from 'react'
import './App.css'

/* ── Seed Data ── */
const SEED_USERS = [
  { id: 1, name: 'Arjun Mehta', email: 'arjun.mehta@techcorp.in', contact: '+91 98765 43210', designation: 'Senior Developer', company: 'TechCorp India', address: '501, Cyber Tower, Hitech City, Hyderabad' },
  { id: 2, name: 'Priya Sharma', email: 'priya.sharma@innosoft.com', contact: '+91 87654 32109', designation: 'Product Manager', company: 'InnoSoft Solutions', address: '12-A, MG Road, Bengaluru, Karnataka' },
  { id: 3, name: 'Ravi Patel', email: 'ravi.patel@cloudnine.io', contact: '+91 76543 21098', designation: 'DevOps Engineer', company: 'CloudNine Labs', address: '302, Trade Centre, BKC, Mumbai' },
  { id: 4, name: 'Sneha Iyer', email: 'sneha.iyer@datasync.co', contact: '+91 65432 10987', designation: 'Data Analyst', company: 'DataSync Analytics', address: '78, Anna Salai, Chennai, Tamil Nadu' },
]

let nextId = 5

/* ═══════════════════════════════════════
   Toast Component
   ═══════════════════════════════════════ */
function ToastContainer({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span>{t.icon}</span>
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  )
}

/* ═══════════════════════════════════════
   User Card Component
   ═══════════════════════════════════════ */
function UserCard({ user, highlight, onView, onEdit, onDelete }) {
  const initials = user.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className={`user-card${highlight ? ' highlight' : ''}`} style={{ animationDelay: `${(user.id % 8) * 0.06}s` }}>
      <div className="card-header">
        <div className="card-avatar">{initials}</div>
        <div className="card-identity">
          <h3>{user.name}</h3>
          <span className="card-id">ID #{user.id}</span>
        </div>
        <div className="card-actions">
          <button className="btn-icon view" title="View" onClick={() => onView(user)}>👁</button>
          <button className="btn-icon edit" title="Edit" onClick={() => onEdit(user)}>✏️</button>
          <button className="btn-icon delete" title="Delete" onClick={() => onDelete(user)}>🗑</button>
        </div>
      </div>
      <div className="card-details">
        <div className="card-detail"><span className="detail-icon">✉️</span><span>{user.email}</span></div>
        <div className="card-detail"><span className="detail-icon">📞</span><span>{user.contact}</span></div>
        <div className="card-detail"><span className="detail-icon">💼</span><span>{user.designation} · {user.company}</span></div>
        <div className="card-detail"><span className="detail-icon">📍</span><span>{user.address}</span></div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════
   Modal Shell
   ═══════════════════════════════════════ */
function Modal({ title, onClose, children }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════
   User Form (Add / Edit)
   ═══════════════════════════════════════ */
function UserForm({ initial, onSubmit, onCancel, submitLabel }) {
  const [form, setForm] = useState(
    initial || { name: '', email: '', contact: '', designation: '', company: '', address: '' }
  )

  const handle = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Name</label>
        <input type="text" value={form.name} onChange={handle('name')} placeholder="Full name" required />
      </div>
      <div className="form-group">
        <label>Email</label>
        <input type="email" value={form.email} onChange={handle('email')} placeholder="email@example.com" required />
      </div>
      <div className="form-group">
        <label>Contact No</label>
        <input type="tel" value={form.contact} onChange={handle('contact')} placeholder="+91 XXXXX XXXXX" required />
      </div>
      <div className="form-group">
        <label>Designation</label>
        <input type="text" value={form.designation} onChange={handle('designation')} placeholder="Job title" required />
      </div>
      <div className="form-group">
        <label>Company</label>
        <input type="text" value={form.company} onChange={handle('company')} placeholder="Company name" required />
      </div>
      <div className="form-group">
        <label>Address</label>
        <textarea rows={2} value={form.address} onChange={handle('address')} placeholder="Street, City, State" required />
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-primary">{submitLabel}</button>
      </div>
    </form>
  )
}

/* ═══════════════════════════════════════
   View User Modal Content
   ═══════════════════════════════════════ */
function ViewUser({ user }) {
  const fields = [
    { label: 'ID', value: `#${user.id}` },
    { label: 'Name', value: user.name },
    { label: 'Email', value: user.email },
    { label: 'Contact No', value: user.contact },
    { label: 'Designation', value: user.designation },
    { label: 'Company', value: user.company },
    { label: 'Address', value: user.address },
  ]

  return (
    <div className="view-detail">
      {fields.map((f) => (
        <div key={f.label} className="view-field">
          <div className="field-label">{f.label}</div>
          <div className="field-value">{f.value}</div>
        </div>
      ))}
    </div>
  )
}

/* ═══════════════════════════════════════
   Delete Confirmation
   ═══════════════════════════════════════ */
function DeleteConfirm({ user, onConfirm, onCancel }) {
  return (
    <div className="delete-confirm">
      <span className="delete-icon">⚠️</span>
      <p>Are you sure you want to delete</p>
      <p className="user-name">{user.name}</p>
      <p style={{ marginTop: '0.25rem' }}>ID #{user.id}</p>
      <div className="form-actions" style={{ marginTop: '1.5rem' }}>
        <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
        <button className="btn btn-danger" onClick={onConfirm}>Delete User</button>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════
   Main App
   ═══════════════════════════════════════ */
function App() {
  const [users, setUsers] = useState(SEED_USERS)
  const [searchQuery, setSearchQuery] = useState('')
  const [highlightId, setHighlightId] = useState(null)
  const [modal, setModal] = useState(null)        // { type: 'add' | 'view' | 'edit' | 'delete', user? }
  const [toasts, setToasts] = useState([])

  /* ── Toast helper ── */
  const addToast = useCallback((message, type = 'success', icon = '✅') => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, type, icon }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000)
  }, [])

  /* ── CRUD Handlers ── */
  const handleAdd = (data) => {
    const newUser = { ...data, id: nextId++ }
    setUsers((prev) => [...prev, newUser])
    setModal(null)
    addToast(`${data.name} added successfully`)
  }

  const handleUpdate = (data) => {
    setUsers((prev) => prev.map((u) => (u.id === modal.user.id ? { ...data, id: modal.user.id } : u)))
    setModal(null)
    addToast(`${data.name} updated successfully`, 'info', '✏️')
  }

  const handleDelete = () => {
    const name = modal.user.name
    setUsers((prev) => prev.filter((u) => u.id !== modal.user.id))
    setModal(null)
    addToast(`${name} deleted`, 'error', '🗑')
  }

  /* ── Search by ID ── */
  const handleSearch = () => {
    const id = parseInt(searchQuery, 10)
    if (isNaN(id)) {
      addToast('Please enter a valid numeric ID', 'error', '⚠️')
      return
    }
    const found = users.find((u) => u.id === id)
    if (found) {
      setHighlightId(id)
      setTimeout(() => setHighlightId(null), 3000)
      // scroll the card into view
      const el = document.getElementById(`user-card-${id}`)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      addToast(`Found user: ${found.name}`, 'success', '🔍')
    } else {
      addToast(`No user found with ID #${id}`, 'error', '❌')
    }
  }

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch()
  }

  const closeModal = () => setModal(null)

  return (
    <div className="app">
      <ToastContainer toasts={toasts} />

      {/* ── Header ── */}
      <header className="app-header">
        <h1>👥 User Management</h1>
        <p>Search, add, view, edit and delete users with ease</p>
      </header>

      {/* ── Stats ── */}
      <div className="stats-bar">
        <div className="stat-chip">
          <span>Total Users</span>
          <span className="stat-value">{users.length}</span>
        </div>
      </div>

      {/* ── Toolbar ── */}
      <div className="toolbar">
        <div className="search-group">
          <input
            className="search-input"
            type="text"
            placeholder="Search by User ID…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
          />
          <button className="btn btn-secondary" onClick={handleSearch}>🔍 Search</button>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ type: 'add' })}>＋ Add User</button>
      </div>

      {/* ── User Grid ── */}
      {users.length > 0 ? (
        <div className="user-grid">
          {users.map((user) => (
            <div key={user.id} id={`user-card-${user.id}`}>
              <UserCard
                user={user}
                highlight={highlightId === user.id}
                onView={(u) => setModal({ type: 'view', user: u })}
                onEdit={(u) => setModal({ type: 'edit', user: u })}
                onDelete={(u) => setModal({ type: 'delete', user: u })}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          <h3>No users yet</h3>
          <p>Click "Add User" to create your first user</p>
        </div>
      )}

      {/* ── Modals ── */}
      {modal?.type === 'add' && (
        <Modal title="Add New User" onClose={closeModal}>
          <UserForm submitLabel="Add User" onSubmit={handleAdd} onCancel={closeModal} />
        </Modal>
      )}

      {modal?.type === 'view' && (
        <Modal title="User Details" onClose={closeModal}>
          <ViewUser user={modal.user} />
        </Modal>
      )}

      {modal?.type === 'edit' && (
        <Modal title="Edit User" onClose={closeModal}>
          <UserForm
            initial={{
              name: modal.user.name,
              email: modal.user.email,
              contact: modal.user.contact,
              designation: modal.user.designation,
              company: modal.user.company,
              address: modal.user.address,
            }}
            submitLabel="Save Changes"
            onSubmit={handleUpdate}
            onCancel={closeModal}
          />
        </Modal>
      )}

      {modal?.type === 'delete' && (
        <Modal title="Confirm Deletion" onClose={closeModal}>
          <DeleteConfirm user={modal.user} onConfirm={handleDelete} onCancel={closeModal} />
        </Modal>
      )}
    </div>
  )
}

export default App
