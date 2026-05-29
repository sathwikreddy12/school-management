import { useState } from 'react'
import { UserPlus, Search, Filter, Eye, CheckCircle, XCircle, Clock } from 'lucide-react'
import './Dashboard.css'
import './Admissions.css'

const applications = [
  { id: 'ADM001', name: 'Priya Sharma', grade: 'Grade 10', date: '2024-11-28', status: 'pending', phone: '9876543210' },
  { id: 'ADM002', name: 'Rahul Verma', grade: 'Grade 8', date: '2024-11-27', status: 'approved', phone: '9123456789' },
  { id: 'ADM003', name: 'Ananya Iyer', grade: 'Grade 12', date: '2024-11-26', status: 'pending', phone: '9988776655' },
  { id: 'ADM004', name: 'Karan Mehta', grade: 'Grade 6', date: '2024-11-25', status: 'rejected', phone: '9654321087' },
  { id: 'ADM005', name: 'Sneha Patel', grade: 'Grade 9', date: '2024-11-24', status: 'approved', phone: '9001234567' },
  { id: 'ADM006', name: 'Arjun Singh', grade: 'Grade 11', date: '2024-11-23', status: 'pending', phone: '9765432109' },
]

const statusMap = {
  pending: { label: 'Pending', class: 'badge-yellow', icon: Clock },
  approved: { label: 'Approved', class: 'badge-green', icon: CheckCircle },
  rejected: { label: 'Rejected', class: 'badge-red', icon: XCircle },
}

export default function Admissions() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)

  const filtered = applications.filter(a =>
    (filter === 'all' || a.status === filter) &&
    (a.name.toLowerCase().includes(search.toLowerCase()) || a.id.includes(search))
  )

  return (
    <div className="dashboard animate-fade">
      <div className="page-header">
        <div>
          <h2>Admissions & Enquiry</h2>
          <p>Manage student applications and admission workflows</p>
        </div>
        <button className="btn-action" onClick={() => setShowForm(!showForm)}>
          <UserPlus size={16} /> New Application
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h3>New Admission Application</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Student Full Name</label>
              <input type="text" placeholder="Enter full name" />
            </div>
            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" />
            </div>
            <div className="form-group">
              <label>Applying for Grade</label>
              <select>
                {[...Array(12)].map((_, i) => (
                  <option key={i}>Grade {i + 1}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Parent/Guardian Name</label>
              <input type="text" placeholder="Parent name" />
            </div>
            <div className="form-group">
              <label>Contact Number</label>
              <input type="tel" placeholder="10-digit number" />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="email@example.com" />
            </div>
            <div className="form-group full">
              <label>Previous School</label>
              <input type="text" placeholder="Previous institution name" />
            </div>
            <div className="form-group full">
              <label>Address</label>
              <textarea placeholder="Full address" rows={2} />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn-action">Submit Application</button>
            <button className="btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="filter-bar">
        <div className="search-input-wrap">
          <Search size={15} />
          <input
            type="text"
            placeholder="Search by name or ID..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-tabs">
          {['all', 'pending', 'approved', 'rejected'].map(f => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>App. ID</th>
              <th>Student Name</th>
              <th>Grade</th>
              <th>Phone</th>
              <th>Applied On</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(a => {
              const s = statusMap[a.status]
              return (
                <tr key={a.id}>
                  <td style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>{a.id}</td>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{a.name}</td>
                  <td>{a.grade}</td>
                  <td>{a.phone}</td>
                  <td>{a.date}</td>
                  <td><span className={`badge ${s.class}`}>{s.label}</span></td>
                  <td>
                    <button className="btn-icon-sm"><Eye size={14} /></button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
