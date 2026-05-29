import { Users, GraduationCap, BookOpen, TrendingUp, DollarSign, AlertCircle, CheckCircle, Clock } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import StatCard from '../components/StatCard'
import './Dashboard.css'

const enrollmentData = [
  { month: 'Jun', students: 820 }, { month: 'Jul', students: 950 },
  { month: 'Aug', students: 1100 }, { month: 'Sep', students: 1380 },
  { month: 'Oct', students: 1290 }, { month: 'Nov', students: 1420 },
  { month: 'Dec', students: 1350 }, { month: 'Jan', students: 1510 },
]

const attendanceData = [
  { day: 'Mon', present: 92 }, { day: 'Tue', present: 88 },
  { day: 'Wed', present: 95 }, { day: 'Thu', present: 85 },
  { day: 'Fri', present: 78 },
]

const recentActivities = [
  { icon: CheckCircle, color: '#22d3a5', text: 'New admission: Priya Sharma (Grade 10)', time: '2 min ago' },
  { icon: AlertCircle, color: '#f0b429', text: 'Attendance below 75%: Class 8-B', time: '18 min ago' },
  { icon: Clock, color: '#4f8ef7', text: 'Exam schedule published for Term 2', time: '1 hr ago' },
  { icon: CheckCircle, color: '#22d3a5', text: 'Fee payment received: Rahul Verma', time: '2 hr ago' },
  { icon: AlertCircle, color: '#f43f5e', text: 'Teacher absent: Mrs. Kavitha (Maths)', time: '3 hr ago' },
]

const topClasses = [
  { name: 'Class 12-A', avg: 94, students: 42 },
  { name: 'Class 11-B', avg: 91, students: 38 },
  { name: 'Class 10-A', avg: 89, students: 45 },
  { name: 'Class 9-C', avg: 86, students: 40 },
]

export default function AdminDashboard() {
  return (
    <div className="dashboard animate-fade">
      <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
        <StatCard title="Total Students" value="1,842" sub="↑ 120 this month" icon={Users} color="#4f8ef7" trend={8} />
        <StatCard title="Total Teachers" value="98" sub="12 departments" icon={GraduationCap} color="#7c3aed" trend={3} />
        <StatCard title="Active Courses" value="64" sub="8 departments" icon={BookOpen} color="#22d3a5" />
        <StatCard title="Avg Attendance" value="89.4%" sub="This week" icon={TrendingUp} color="#f0b429" trend={2} />
      </div>

      <div className="dash-row">
        <div className="chart-card wide">
          <div className="chart-header">
            <h3>Enrollment Trend</h3>
            <span className="chart-badge">Last 8 months</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={enrollmentData}>
              <defs>
                <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f8ef7" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#4f8ef7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(79,142,247,0.08)" />
              <XAxis dataKey="month" tick={{ fill: '#8b9dc3', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8b9dc3', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#111b30', border: '1px solid rgba(79,142,247,0.2)', borderRadius: 8, color: '#e8eeff' }} />
              <Area type="monotone" dataKey="students" stroke="#4f8ef7" strokeWidth={2} fill="url(#grad1)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3>Weekly Attendance</h3>
            <span className="chart-badge">This week</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(79,142,247,0.08)" />
              <XAxis dataKey="day" tick={{ fill: '#8b9dc3', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8b9dc3', fontSize: 12 }} axisLine={false} tickLine={false} domain={[60, 100]} />
              <Tooltip contentStyle={{ background: '#111b30', border: '1px solid rgba(79,142,247,0.2)', borderRadius: 8, color: '#e8eeff' }} />
              <Bar dataKey="present" fill="#22d3a5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="dash-row">
        <div className="list-card">
          <div className="chart-header">
            <h3>Recent Activity</h3>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="activity-list">
            {recentActivities.map((a, i) => (
              <div key={i} className="activity-item">
                <a.icon size={16} style={{ color: a.color, flexShrink: 0 }} />
                <span className="activity-text">{a.text}</span>
                <span className="activity-time">{a.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="list-card">
          <div className="chart-header">
            <h3>Top Performing Classes</h3>
            <button className="view-all-btn">Full Report</button>
          </div>
          <div className="class-list">
            {topClasses.map((c, i) => (
              <div key={i} className="class-item">
                <div className="class-rank">#{i + 1}</div>
                <div className="class-info">
                  <span className="class-name">{c.name}</span>
                  <span className="class-students">{c.students} students</span>
                </div>
                <div className="class-avg-wrap">
                  <div className="class-bar-bg">
                    <div className="class-bar-fill" style={{ width: `${c.avg}%` }} />
                  </div>
                  <span className="class-avg">{c.avg}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
