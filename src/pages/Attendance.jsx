import { useState } from 'react'
import { CheckCircle, XCircle, Clock, Download } from 'lucide-react'
import './Dashboard.css'
import './Admissions.css'

const students = [
  { id: 'S001', name: 'Arjun Kumar', roll: '01', percentage: 92 },
  { id: 'S002', name: 'Priya Sharma', roll: '02', percentage: 88 },
  { id: 'S003', name: 'Rahul Verma', roll: '03', percentage: 74 },
  { id: 'S004', name: 'Ananya Iyer', roll: '04', percentage: 96 },
  { id: 'S005', name: 'Karan Mehta', roll: '05', percentage: 68 },
  { id: 'S006', name: 'Sneha Patel', roll: '06', percentage: 91 },
  { id: 'S007', name: 'Vikram Singh', roll: '07', percentage: 85 },
  { id: 'S008', name: 'Meera Nair', roll: '08', percentage: 79 },
]

export default function Attendance() {
  const [attendance, setAttendance] = useState(
    Object.fromEntries(students.map(s => [s.id, 'present']))
  )
  const [selectedClass, setSelectedClass] = useState('10-A')

  const toggle = (id) => {
    setAttendance(prev => ({
      ...prev,
      [id]: prev[id] === 'present' ? 'absent' : prev[id] === 'absent' ? 'late' : 'present'
    }))
  }

  const counts = Object.values(attendance).reduce((acc, v) => {
    acc[v] = (acc[v] || 0) + 1
    return acc
  }, {})

  return (
    <div className="dashboard animate-fade">
      <div className="page-header">
        <div>
          <h2>Attendance Management</h2>
          <p>Mark and track daily attendance</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <select
            value={selectedClass}
            onChange={e => setSelectedClass(e.target.value)}
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '0.6rem 1rem', color: 'var(--text-primary)', fontSize: '0.85rem' }}
          >
            {['10-A', '10-B', '11-A', '11-B', '12-A'].map(c => <option key={c}>Class {c}</option>)}
          </select>
          <button className="btn-outline"><Download size={15} /> Export</button>
          <button className="btn-action"><CheckCircle size={15} /> Save</button>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
        <div className="att-summary-card green">
          <span className="att-count">{counts.present || 0}</span>
          <span className="att-label">Present</span>
        </div>
        <div className="att-summary-card red">
          <span className="att-count">{counts.absent || 0}</span>
          <span className="att-label">Absent</span>
        </div>
        <div className="att-summary-card yellow">
          <span className="att-count">{counts.late || 0}</span>
          <span className="att-label">Late</span>
        </div>
        <div className="att-summary-card blue">
          <span className="att-count">{Math.round(((counts.present || 0) / students.length) * 100)}%</span>
          <span className="att-label">Rate</span>
        </div>
      </div>

      <div className="chart-card">
        <div className="chart-header">
          <h3>Class {selectedClass} — {new Date().toDateString()}</h3>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Click name to toggle status</span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Student Name</th>
              <th>This Month %</th>
              <th>Today's Status</th>
              <th>Toggle</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => {
              const status = attendance[s.id]
              return (
                <tr key={s.id}>
                  <td style={{ color: 'var(--text-muted)' }}>{s.roll}</td>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{s.name}</td>
                  <td>
                    <span className={`badge ${s.percentage >= 85 ? 'badge-green' : s.percentage >= 75 ? 'badge-yellow' : 'badge-red'}`}>
                      {s.percentage}%
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${status === 'present' ? 'badge-green' : status === 'absent' ? 'badge-red' : 'badge-yellow'}`}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </span>
                  </td>
                  <td>
                    <button className="att-toggle-btn" onClick={() => toggle(s.id)}>
                      {status === 'present' ? <CheckCircle size={18} color="#22d3a5" /> :
                       status === 'absent' ? <XCircle size={18} color="#f43f5e" /> :
                       <Clock size={18} color="#f0b429" />}
                    </button>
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
