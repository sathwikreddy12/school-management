import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Users, GraduationCap, BookOpen,
  ClipboardList, Calendar, BarChart3, UserPlus,
  Settings, Bell, ChevronRight, School
} from 'lucide-react'
import './Sidebar.css'

const navGroups = [
  {
    label: 'Dashboards',
    items: [
      { to: '/admin', icon: LayoutDashboard, label: 'Admin Dashboard' },
      { to: '/teacher', icon: GraduationCap, label: 'Teacher Dashboard' },
      { to: '/student', icon: BookOpen, label: 'Student Dashboard' },
    ]
  },
  {
    label: 'Management',
    items: [
      { to: '/admissions', icon: UserPlus, label: 'Admissions' },
      { to: '/attendance', icon: ClipboardList, label: 'Attendance' },
      { to: '/timetable', icon: Calendar, label: 'Timetable' },
      { to: '/results', icon: BarChart3, label: 'Results & Grades' },
    ]
  },
  {
    label: 'System',
    items: [
      { to: '/settings', icon: Settings, label: 'Settings' },
    ]
  }
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <School size={22} />
        </div>
        <div className="logo-text">
          <span className="logo-name">EduCore</span>
          <span className="logo-sub">Management Suite</span>
        </div>
      </div>

      <div className="sidebar-client-logo">
        <div className="client-logo-placeholder">
          <span>Your Logo Here</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navGroups.map((group) => (
          <div key={group.label} className="nav-group">
            <span className="nav-group-label">{group.label}</span>
            {group.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
                <ChevronRight size={14} className="nav-arrow" />
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-avatar">A</div>
          <div className="user-info">
            <span className="user-name">Admin User</span>
            <span className="user-role">Super Admin</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
