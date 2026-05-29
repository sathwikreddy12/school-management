import './Dashboard.css'
import './Timetable.css'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const periods = ['8:00–8:45', '8:45–9:30', '9:30–10:15', 'Break', '10:30–11:15', '11:15–12:00', 'Lunch', '1:00–1:45', '1:45–2:30']

const timetable = {
  Monday:    ['Mathematics', 'Physics', 'Chemistry', null, 'English', 'Computer Sc.', null, 'History', 'P.E.'],
  Tuesday:   ['Physics', 'Mathematics', 'English', null, 'Chemistry', 'History', null, 'Computer Sc.', 'Art'],
  Wednesday: ['English', 'Chemistry', 'Mathematics', null, 'P.E.', 'Physics', null, 'Biology', 'Civics'],
  Thursday:  ['Chemistry', 'English', 'Physics', null, 'Mathematics', 'Computer Sc.', null, 'Art', 'Biology'],
  Friday:    ['Computer Sc.', 'Biology', 'History', null, 'Mathematics', 'English', null, 'Civics', 'P.E.'],
}

const subjectColors = {
  'Mathematics':   '#4f8ef7',
  'Physics':       '#7c3aed',
  'Chemistry':     '#22d3a5',
  'English':       '#f0b429',
  'Computer Sc.':  '#0ed2f7',
  'History':       '#fb923c',
  'P.E.':          '#f43f5e',
  'Biology':       '#22d3a5',
  'Art':           '#a78bfa',
  'Civics':        '#34d399',
}

export default function Timetable() {
  return (
    <div className="dashboard animate-fade">
      <div className="page-header">
        <div>
          <h2>Timetable & Schedule</h2>
          <p>Class 10-A · Term 2 · 2024–25</p>
        </div>
        <select style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '0.6rem 1rem', color: 'var(--text-primary)', fontSize: '0.85rem' }}>
          {['Class 10-A', 'Class 10-B', 'Class 11-A', 'Class 12-A'].map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="timetable-wrap">
        <div className="timetable-grid">
          <div className="tt-header-cell tt-corner">Period / Day</div>
          {days.map(d => (
            <div key={d} className="tt-header-cell">{d}</div>
          ))}

          {periods.map((period, pi) => (
            <>
              <div key={`p${pi}`} className={`tt-period-cell ${period === 'Break' || period === 'Lunch' ? 'break-row' : ''}`}>
                {period}
              </div>
              {days.map(day => {
                const subject = timetable[day][pi]
                const isBreak = period === 'Break' || period === 'Lunch'
                return (
                  <div key={`${day}-${pi}`} className={`tt-cell ${isBreak ? 'break-cell' : ''}`}>
                    {isBreak ? (
                      <span className="break-label">{period}</span>
                    ) : subject ? (
                      <div className="subject-chip" style={{ '--sub-color': subjectColors[subject] || '#4f8ef7' }}>
                        <span className="sub-dot" />
                        {subject}
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </>
          ))}
        </div>
      </div>
    </div>
  )
}
