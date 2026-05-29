import { Bell, Search, Sun, ChevronDown } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import './Header.css'

const pageTitles = {
  '/admin': 'Admin Dashboard',
  '/teacher': 'Teacher Dashboard',
  '/student': 'Student Dashboard',
  '/admissions': 'Admissions & Enquiry',
  '/attendance': 'Attendance Management',
  '/timetable': 'Timetable & Schedule',
  '/results': 'Results & Grades',
  '/settings': 'Settings',
}

export default function Header() {
  const { pathname } = useLocation()
  const title = pageTitles[pathname] || 'EduCore'

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="page-title">{title}</h1>
        <span className="breadcrumb">Academic Year 2024–25</span>
      </div>
      <div className="header-right">
        <div className="search-bar">
          <Search size={15} />
          <input type="text" placeholder="Search students, teachers..." />
        </div>
        <button className="icon-btn notif-btn">
          <Bell size={18} />
          <span className="notif-badge">3</span>
        </button>
        <div className="header-user">
          <div className="header-avatar">A</div>
          <span className="header-username">Admin</span>
          <ChevronDown size={14} />
        </div>
      </div>
    </header>
  )
}
