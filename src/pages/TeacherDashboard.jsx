import { Users, ClipboardList, BookOpen, Star } from 'lucide-react'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import StatCard from '../components/StatCard'
import './Dashboard.css'

const classPerf = [
  { subject: 'Maths', A: 88 }, { subject: 'Science', A: 82 },
  { subject: 'English', A: 91 }, { subject: 'History', A: 75 },
  { subject: 'Civics', A: 79 },
]

const gradesTrend = [
  { test: 'Test 1', avg: 72 }, { test: 'Test 2', avg: 76 },
  { test: 'Mid', avg: 80 }, { test: 'Test 3', avg: 78 },
  { test: 'Test 4', avg: 84 }, { test: 'Final', avg: 88 },
]

const myClasses = [
  { name: 'Class 10-A', subject: 'Mathematics', students: 42, next: 'Today 10:00 AM' },
  { name: 'Class 10-B', subject: 'Mathematics', students: 38, next: 'Today 12:00 PM' },
  { name: 'Class 11-A', subject: 'Applied Maths', students: 35, next: 'Tomorrow 9:00 AM' },
]

const pendingTasks = [
  { task: 'Grade Test 2 papers — Class 10-A', due: 'Today', priority: 'high' },
  { task: 'Submit lesson plan for next week', due: 'Tomorrow', priority: 'medium' },
  { task: 'Parent-teacher meeting prep', due: 'Fri', priority: 'low' },
  { task: 'Upload result sheet — Class 11-A', due: 'Mon', priority: 'medium' },
]

export default function TeacherDashboard() {
  return (
    <div className="dashboard animate-fade">
      <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
        <StatCard title="My Classes" value="3" sub="Active this term" icon={BookOpen} color="#7c3aed" />
        <StatCard title="Total Students" value="115" sub="Across all classes" icon={Users} color="#4f8ef7" trend={5} />
        <StatCard title="Avg Class Score" value="83.2%" sub="This term" icon={Star} color="#f0b429" trend={4} />
        <StatCard title="Pending Tasks" value="4" sub="Due this week" icon={ClipboardList} color="#f43f5e" />
      </div>

      <div className="dash-row">
        <div className="chart-card">
          <div className="chart-header">
            <h3>Grade Trend</h3>
            <span className="chart-badge">Class 10-A</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={gradesTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(79,142,247,0.08)" />
              <XAxis dataKey="test" tick={{ fill: '#8b9dc3', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8b9dc3', fontSize: 12 }} axisLine={false} tickLine={false} domain={[60, 100]} />
              <Tooltip contentStyle={{ background: '#111b30', border: '1px solid rgba(79,142,247,0.2)', borderRadius: 8, color: '#e8eeff' }} />
              <Line type="monotone" dataKey="avg" stroke="#7c3aed" strokeWidth={2.5} dot={{ fill: '#7c3aed', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3>Subject Performance</h3>
            <span className="chart-badge">Radar View</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={classPerf}>
              <PolarGrid stroke="rgba(79,142,247,0.12)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#8b9dc3', fontSize: 11 }} />
              <Radar dataKey="A" stroke="#4f8ef7" fill="#4f8ef7" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="dash-row equal">
        <div className="list-card">
          <div className="chart-header">
            <h3>My Classes</h3>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="class-list-full">
            {myClasses.map((c, i) => (
              <div key={i} className="my-class-item">
                <div className="my-class-badge">{c.subject.charAt(0)}</div>
                <div className="my-class-info">
                  <span className="class-name">{c.name} — {c.subject}</span>
                  <span className="class-students">{c.students} students · Next: {c.next}</span>
                </div>
                <button className="btn-sm">Manage</button>
              </div>
            ))}
          </div>
        </div>

        <div className="list-card">
          <div className="chart-header">
            <h3>Pending Tasks</h3>
            <button className="view-all-btn">All Tasks</button>
          </div>
          <div className="task-list">
            {pendingTasks.map((t, i) => (
              <div key={i} className="task-item">
                <div className={`task-dot priority-${t.priority}`} />
                <div className="task-info">
                  <span className="task-text">{t.task}</span>
                  <span className="task-due">Due: {t.due}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
