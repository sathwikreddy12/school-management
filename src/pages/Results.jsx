import { BarChart2, Download, Search } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import './Dashboard.css'
import './Admissions.css'

const results = [
  { roll: '01', name: 'Arjun Kumar', maths: 88, physics: 82, chemistry: 90, english: 76, cs: 95, total: 431, grade: 'A' },
  { roll: '02', name: 'Priya Sharma', maths: 91, physics: 87, chemistry: 94, english: 82, cs: 89, total: 443, grade: 'A+' },
  { roll: '03', name: 'Rahul Verma', maths: 72, physics: 68, chemistry: 76, english: 70, cs: 80, total: 366, grade: 'B' },
  { roll: '04', name: 'Ananya Iyer', maths: 95, physics: 92, chemistry: 97, english: 88, cs: 98, total: 470, grade: 'A+' },
  { roll: '05', name: 'Karan Mehta', maths: 64, physics: 60, chemistry: 67, english: 72, cs: 75, total: 338, grade: 'C+' },
  { roll: '06', name: 'Sneha Patel', maths: 85, physics: 79, chemistry: 83, english: 80, cs: 88, total: 415, grade: 'A' },
]

const subjectAvg = [
  { subject: 'Maths', avg: 82 },
  { subject: 'Physics', avg: 78 },
  { subject: 'Chemistry', avg: 84 },
  { subject: 'English', avg: 78 },
  { subject: 'CS', avg: 87 },
]

const gradeDistrib = [
  { name: 'A+', value: 2, color: '#22d3a5' },
  { name: 'A',  value: 2, color: '#4f8ef7' },
  { name: 'B',  value: 1, color: '#f0b429' },
  { name: 'C+', value: 1, color: '#f43f5e' },
]

export default function Results() {
  return (
    <div className="dashboard animate-fade">
      <div className="page-header">
        <div>
          <h2>Results & Grades</h2>
          <p>Class 10-A · Term 2 Examinations · 2024–25</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <select style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '0.6rem 1rem', color: 'var(--text-primary)', fontSize: '0.85rem' }}>
            {['Class 10-A', 'Class 10-B', 'Class 11-A'].map(c => <option key={c}>{c}</option>)}
          </select>
          <button className="btn-action"><Download size={15} /> Export</button>
        </div>
      </div>

      <div className="dash-row equal" style={{ marginBottom: '1.5rem' }}>
        <div className="chart-card">
          <div className="chart-header">
            <h3>Subject-wise Avg Score</h3>
            <span className="chart-badge">Class average</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={subjectAvg}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(79,142,247,0.08)" />
              <XAxis dataKey="subject" tick={{ fill: '#8b9dc3', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8b9dc3', fontSize: 12 }} axisLine={false} tickLine={false} domain={[60, 100]} />
              <Tooltip contentStyle={{ background: '#111b30', border: '1px solid rgba(79,142,247,0.2)', borderRadius: 8, color: '#e8eeff' }} />
              <Bar dataKey="avg" fill="#4f8ef7" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3>Grade Distribution</h3>
            <span className="chart-badge">This term</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', height: 200 }}>
            <ResponsiveContainer width="60%" height={180}>
              <PieChart>
                <Pie data={gradeDistrib} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                  {gradeDistrib.map((g, i) => <Cell key={i} fill={g.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#111b30', border: '1px solid rgba(79,142,247,0.2)', borderRadius: 8, color: '#e8eeff' }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {gradeDistrib.map(g => (
                <div key={g.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: g.color }} />
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{g.name}: {g.value} students</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="chart-card">
        <div className="chart-header">
          <h3>Result Sheet</h3>
          <button className="view-all-btn">Print</button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Roll</th>
              <th>Student Name</th>
              <th>Maths</th>
              <th>Physics</th>
              <th>Chemistry</th>
              <th>English</th>
              <th>CS</th>
              <th>Total /500</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {results.map(r => (
              <tr key={r.roll}>
                <td style={{ color: 'var(--text-muted)' }}>{r.roll}</td>
                <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{r.name}</td>
                <td>{r.maths}</td>
                <td>{r.physics}</td>
                <td>{r.chemistry}</td>
                <td>{r.english}</td>
                <td>{r.cs}</td>
                <td style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{r.total}</td>
                <td>
                  <span className={`badge ${r.grade === 'A+' ? 'badge-green' : r.grade === 'A' ? 'badge-blue' : r.grade === 'B' ? 'badge-yellow' : 'badge-red'}`}>
                    {r.grade}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
