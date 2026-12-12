
import {
  FaUserInjured, FaUserMd, FaCalendarCheck,
  FaMoneyBillWave, FaArrowUp, FaArrowDown
} from 'react-icons/fa';

import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, BarChart, Bar
} from 'recharts';

const patientData = [
  { month: 'Jan', patients: 120 },
  { month: 'Feb', patients: 180 },
  { month: 'Mar', patients: 150 },
  { month: 'Apr', patients: 230 },
  { month: 'May', patients: 190 },
  { month: 'Jun', patients: 280 },
  { month: 'Jul', patients: 320 }
];

const appointmentData = [
  { day: 'Mon', appointments: 35 },
  { day: 'Tue', appointments: 48 },
  { day: 'Wed', appointments: 40 },
  { day: 'Thu', appointments: 58 },
  { day: 'Fri', appointments: 45 },
  { day: 'Sat', appointments: 30 },
  { day: 'Sun', appointments: 20 }
];

const activities = [
  { name: 'Rahul Sharma', action: 'New patient registered', time: '09:30 AM', status: 'Completed' },
  { name: 'Dr. Priya Singh', action: 'Appointment completed', time: '10:15 AM', status: 'Completed' },
  { name: 'Amit Kumar', action: 'Payment received', time: '11:00 AM', status: 'Paid' },
  { name: 'Neha Patel', action: 'Appointment booked', time: '11:45 AM', status: 'Pending' }
];

const stats = [
  {
    title: 'Total Patients',
    value: '2,450',
    change: '+12.5%',
    positive: true,
    icon: <FaUserInjured />,
    color: 'blue'
  },
  {
    title: 'Total Doctors',
    value: '85',
    change: '+4.2%',
    positive: true,
    icon: <FaUserMd />,
    color: 'green'
  },
  {
    title: 'Appointments',
    value: '320',
    change: '+8.3%',
    positive: true,
    icon: <FaCalendarCheck />,
    color: 'purple'
  },
  {
    title: 'Total Revenue',
    value: '₹8,45,000',
    change: '-2.4%',
    positive: false,
    icon: <FaMoneyBillWave />,
    color: 'orange'
  }
];

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="page-heading">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Welcome back! Here's what's happening at your hospital today.</p>
        </div>
        <div className="date-label">
          {new Date().toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
          })}
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((item) => (
          <div className="stat-card" key={item.title}>
            <div className={`stat-icon ${item.color}`}>
              {item.icon}
            </div>
            <p className="stat-title">{item.title}</p>
            <h3>{item.value}</h3>
            <div className={`stat-change ${item.positive ? 'up' : 'down'}`}>
              {item.positive ? <FaArrowUp /> : <FaArrowDown />}
              <span>{item.change}</span>
              <span className="change-caption"> vs last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h5>Patient Overview</h5>
              <p>Monthly patient registrations</p>
            </div>
            <span className="panel-tag">Last 7 months</span>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={patientData}>
                <defs>
                  <linearGradient id="patientGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="patients"
                  stroke="#2563eb"
                  strokeWidth={3}
                  fill="url(#patientGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h5>Appointments</h5>
              <p>Weekly appointment statistics</p>
            </div>
            <span className="panel-tag">This week</span>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={appointmentData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="appointments" fill="#14b8a6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="panel activity-panel">
        <div className="panel-heading">
          <div>
            <h5>Recent Activities</h5>
            <p>Latest hospital activities</p>
          </div>
          <button className="view-all-button">View all</button>
        </div>

        <div className="table-responsive">
          <table className="table activity-table">
            <thead>
              <tr>
                <th>NAME</th>
                <th>ACTIVITY</th>
                <th>TIME</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {activities.map((activity) => (
                <tr key={`${activity.name}-${activity.time}`}>
                  <td className="activity-name">{activity.name}</td>
                  <td>{activity.action}</td>
                  <td>{activity.time}</td>
                  <td>
                    <span className={`status-badge ${activity.status.toLowerCase()}`}>
                      {activity.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
