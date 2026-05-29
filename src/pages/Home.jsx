import { Link } from 'react-router-dom'
import {
  GraduationCap, Users, BookOpen, BarChart3,
  ArrowRight, School, Shield, Zap, Globe,
  ClipboardList, Calendar, UserPlus
} from 'lucide-react'
import './Home.css'

const features = [
  { icon: Users, title: 'Student Management', desc: 'Complete student profiles, enrollment, and academic tracking in one place.', color: '#4f8ef7' },
  { icon: GraduationCap, title: 'Teacher Portal', desc: 'Empower educators with tools for attendance, grades, and class management.', color: '#7c3aed' },
  { icon: ClipboardList, title: 'Attendance System', desc: 'Digital attendance tracking with real-time reports and parent notifications.', color: '#22d3a5' },
  { icon: Calendar, title: 'Smart Timetable', desc: 'Automated scheduling for classes, exams, and extracurricular activities.', color: '#f0b429' },
  { icon: BarChart3, title: 'Results & Analytics', desc: 'Comprehensive grade management with performance insights and reports.', color: '#f43f5e' },
  { icon: UserPlus, title: 'Admissions', desc: 'Streamlined admission workflow from enquiry to enrollment confirmation.', color: '#fb923c' },
]

const stats = [
  { value: '10,000+', label: 'Students Managed' },
  { value: '500+', label: 'Institutions' },
  { value: '99.9%', label: 'Uptime' },
  { value: '24/7', label: 'Support' },
]

const portals = [
  { to: '/admin', label: 'Admin Portal', desc: 'Full system control', icon: Shield, color: '#4f8ef7' },
  { to: '/teacher', label: 'Teacher Portal', desc: 'Manage your classes', icon: GraduationCap, color: '#7c3aed' },
  { to: '/student', label: 'Student Portal', desc: 'Track your progress', icon: BookOpen, color: '#22d3a5' },
]

export default function Home() {
  return (
    <div className="home">
      {/* Navbar */}
      <nav className="home-nav">
        <div className="nav-brand">
          <div className="nav-logo-icon"><School size={20} /></div>
          <div className="nav-logo-text">
            <span className="nav-logo-name">EduCore</span>
          </div>
        </div>
        <div className="nav-client-logo">
          <div className="nav-client-placeholder">Client Logo</div>
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#portals">Portals</a>
          <Link to="/admin" className="nav-cta">Get Started <ArrowRight size={15} /></Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb orb-1" />
          <div className="hero-orb orb-2" />
          <div className="hero-grid" />
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <Zap size={12} /> Next-Generation Education Platform
          </div>
          <h1 className="hero-title">
            Manage Your Institution<br />
            <span className="hero-gradient">Smarter & Faster</span>
          </h1>
          <p className="hero-desc">
            A complete school and college management suite — from admissions to results,
            attendance to timetables. Everything your institution needs in one powerful platform.
          </p>
          <div className="hero-actions">
            <Link to="/admin" className="btn-primary">
              Enter Admin Portal <ArrowRight size={16} />
            </Link>
            <Link to="/student" className="btn-ghost">
              Student Login
            </Link>
          </div>
          <div className="hero-stats">
            {stats.map(s => (
              <div key={s.label} className="hero-stat">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section" id="features">
        <div className="section-header">
          <span className="section-tag">Features</span>
          <h2>Everything Your Institution Needs</h2>
          <p>A comprehensive suite of tools designed for modern educational management.</p>
        </div>
        <div className="features-grid">
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon" style={{ background: `${f.color}18`, color: f.color }}>
                <f.icon size={22} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portals */}
      <section className="portals-section" id="portals">
        <div className="section-header">
          <span className="section-tag">Access</span>
          <h2>Choose Your Portal</h2>
          <p>Dedicated experiences for every role in your institution.</p>
        </div>
        <div className="portals-grid">
          {portals.map((p) => (
            <Link key={p.to} to={p.to} className="portal-card">
              <div className="portal-icon" style={{ background: `${p.color}18`, color: p.color }}>
                <p.icon size={28} />
              </div>
              <h3>{p.label}</h3>
              <p>{p.desc}</p>
              <span className="portal-enter" style={{ color: p.color }}>
                Enter <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-brand">
          <School size={18} />
          <span>EduCore</span>
        </div>
        <p>© 2024 EduCore Management Suite. Built for modern institutions.</p>
      </footer>
    </div>
  )
}
