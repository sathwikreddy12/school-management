import { BookOpen, TrendingUp, ClipboardList, Award } from 'lucide-react'
import { RadialBarChart, RadialBar, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import StatCard from '../components/StatCard'
import './Dashboard.css'

const grades = [
  { subject: 'Mathematics', score: 88, grade: 'A', teacher: 'Mrs. Kavitha' },
  { subject: 'Physics', score: 82, grade: 'B+', teacher: 'Mr. Rajan' },
  { subject: 'Chemistry', score: 90, grade: 'A+', teacher: 'Mrs. Priya' },
  { subject: 'English', score: 76, grade: 'B', teacher: 'Mr. Thomas' },
  { subject: 'Computer Science', score: 95, grade: 'A+', teacher: 'Mrs. Lakshmi' },
]

const progressData = [
  { month: 'Jul', score: 72 }, { month: 'Aug', score: 75 },
  { month: 'Sep', score: 79 }, { month: 'Oct', score: 76 },
  { month: 'Nov', score: 83 }, { month: 'Dec', score: 88 },
]

const attendance = [
  { name: 'Present', value: 89, fill: '#22d3a5' },
]

const upcomingExams = [
  { subject: 'Mathematics', date: 'Dec 18', type: 'Final Exam' },
  { subject: 'Physics', date: 'Dec 20', type: 'Final Exam' },
  { subject: 'Chemistry', date: 'Dec 22', type: 'Practical' },
]

export default function StudentDashboard() {
  return (
    <div className="dashboard animate-fade">
      <div className="student-welcome">
        <div>
          <h2>Welcome back, <span className="name-highlight">Arjun Kumar</span> 👋</h2>
          <p>Class 12-A · Roll No: 24 · Academic Year 2024–25</p>
        </div>
        <div className="student-badge-row">
          <span className="student-badge">🏆 Top 10 in Class</span>
          <span className="student-badge blue">📚 92% Attendance</span>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
        <StatCard title="Overall GPA" value="8.7" sub="Out of 10" icon={Award} color="#f0b429" trend={6} />
        <StatCard title="Attendance" value="89%" sub="127/143 days" icon={ClipboardList} color="#22d3a5" />
        <StatCard title="Rank in Class" value="#7" sub="Out of 42 students" icon={TrendingUp} color="#4f8ef7" trend={3} />
        <StatCard title="Subjects" value="5" sub="Active this term" icon={BookOpen} color="#7c3aed" />
      </div>

      <div className="dash-row">
        <div className="chart-card">
          <div className="chart-header">
            <h3>Academic Progress</h3>
            <span className="chart-badge">This term</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(79,142,247,0.08)" />
              <XAxis dataKey="month" tick={{ fill: '#8b9dc3', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8b9dc3', fontSize: 12 }} axisLine={false} tickLine={false} domain={[60, 100]} />
              <Tooltip contentStyle={{ background: '#111b30', border: '1px solid rgba(79,142,247,0.2)', borderRadius: 8, color: '#e8eeff' }} />
              <Line type="monotone" dataKey="score" stroke="#22d3a5" strokeWidth={2.5} dot={{ fill: '#22d3a5', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="list-card">
          <div className="chart-header">
            <h3>Upcoming Exams</h3>
            <button className="view-all-btn">Full Schedule</button>
          </div>
          <div className="exam-list">
            {upcomingExams.map((e, i) => (
              <div key={i} className="exam-item">
                <div className="exam-date-box">
                  <span className="exam-day">{e.date.split(' ')[1]}</span>
                  <span className="exam-month">{e.date.split(' ')[0]}</span>
                </div>
                <div className="exam-info">
                  <span className="exam-subject">{e.subject}</span>
                  <span className="exam-type">{e.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="chart-card" style={{ marginBottom: '1.5rem' }}>
        <div className="chart-header">
          <h3>Subject-wise Grades</h3>
          <button className="view-all-btn">Full Report</button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Teacher</th>
              <th>Score</th>
              <th>Grade</th>
              <th>Progress</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((g, i) => (
              <tr key={i}>
                <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{g.subject}</td>
                <td>{g.teacher}</td>
                <td>{g.score}/100</td>
                <td>
                  <span className={`badge ${g.score >= 90 ? 'badge-green' : g.score >= 80 ? 'badge-blue' : 'badge-yellow'}`}>
                    {g.grade}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div className="class-bar-bg" style={{ width: 100 }}>
                      <div className="class-bar-fill" style={{ width: `${g.score}%` }} />
                    </div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--accent-primary)' }}>{g.score}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
