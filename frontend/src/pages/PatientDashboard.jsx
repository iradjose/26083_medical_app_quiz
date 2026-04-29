import { useState, useEffect } from 'react';
import { CalendarDays, PlusCircle } from 'lucide-react';

function PatientDashboard({ user }) {
  const [activeTab, setActiveTab] = useState('appointments');
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  // Booking/Reschedule Form States
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');
  
  // Reschedule Modal States
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [rescheduleTarget, setRescheduleTarget] = useState(null);

  useEffect(() => {
    fetchAppointments();
    if (activeTab === 'book') {
      fetchDoctors();
    }
  }, [activeTab]);

  const fetchAppointments = async () => {
    const res = await fetch(`http://localhost:8080/api/appointments/patient/${user.referenceId}`);
    if (res.ok) setAppointments(await res.json());
  };

  const fetchDoctors = async () => {
    const res = await fetch('http://localhost:8080/api/admin/doctors');
    if (res.ok) {
      const allDocs = await res.json();
      setDoctors(allDocs.filter(d => d.available));
    }
  };

  const handleBook = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:8080/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        patientId: user.referenceId,
        patientName: user.username, // Using username as name fallback
        doctorId: doctorId,
        appointmentDate: date,
        timeSlot: time
      })
    });
    if (res.ok) {
      setMessage('Appointment booked successfully!');
      setDoctorId('');
      setDate('');
      setTime('');
      setTimeout(() => { setMessage(''); setActiveTab('appointments'); }, 2000);
    }
  };

  const handleCancel = async (id) => {
    if(confirm('Are you sure you want to cancel this appointment?')) {
      await fetch(`http://localhost:8080/api/appointments/${id}/cancel`, { method: 'PUT' });
      fetchAppointments();
    }
  };

  const openReschedule = (appt) => {
    setRescheduleTarget(appt);
    setDate(appt.appointmentDate);
    setTime(appt.timeSlot);
    setShowRescheduleModal(true);
  };

  const submitReschedule = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:8080/api/appointments/${rescheduleTarget.id}/reschedule`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ appointmentDate: date, timeSlot: time })
    });
    setShowRescheduleModal(false);
    fetchAppointments();
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <ul className="sidebar-menu">
          <li className={`sidebar-item ${activeTab === 'appointments' ? 'active' : ''}`} onClick={() => setActiveTab('appointments')}>
            <CalendarDays size={20} /> My Appointments
          </li>
          <li className={`sidebar-item ${activeTab === 'book' ? 'active' : ''}`} onClick={() => setActiveTab('book')}>
            <PlusCircle size={20} /> Book Appointment
          </li>
        </ul>
      </aside>

      <main className="main-content">
        {activeTab === 'appointments' && (
          <div className="dashboard-card">
            <h2>My Appointments</h2>
            <p style={{marginBottom: '1rem', color: '#65676B'}}>Track the status of your bookings or make changes to them below.</p>
            
            {appointments.length === 0 ? (
              <p>You have no appointments. Go to "Book Appointment" to schedule one.</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Doctor ID</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Doctor Notes</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map(a => (
                    <tr key={a.id}>
                      <td>{a.doctorId}</td>
                      <td>{a.appointmentDate}</td>
                      <td>{a.timeSlot}</td>
                      <td><span className={`badge ${a.status?.toLowerCase()}`}>{a.status}</span></td>
                      <td>{a.doctorNotes || '-'}</td>
                      <td>
                        {a.status !== 'CANCELED' && a.status !== 'DECLINED' && (
                          <div className="button-group" style={{marginTop: 0}}>
                            <button className="action-btn" onClick={() => openReschedule(a)}>Reschedule</button>
                            <button className="cancel-btn" onClick={() => handleCancel(a.id)}>Cancel</button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'book' && (
          <div className="dashboard-card">
            <h2>Book New Appointment</h2>
            {message && <div className="success-message">{message}</div>}
            <form onSubmit={handleBook} className="form-container">
              <div className="form-group">
                <label>Select Doctor</label>
                <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} required>
                  <option value="">-- Choose a Doctor --</option>
                  {doctors.map(d => (
                    <option key={d.id} value={d.id}>{d.fullName} ({d.specialization})</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required min={new Date().toISOString().split('T')[0]} />
              </div>
              <div className="form-group">
                <label>Time Slot</label>
                <select value={time} onChange={(e) => setTime(e.target.value)} required>
                  <option value="">-- Select Time --</option>
                  <option value="09:00-10:00">09:00 - 10:00 AM</option>
                  <option value="10:00-11:00">10:00 - 11:00 AM</option>
                  <option value="11:00-12:00">11:00 - 12:00 PM</option>
                  <option value="14:00-15:00">02:00 - 03:00 PM</option>
                  <option value="15:00-16:00">03:00 - 04:00 PM</option>
                </select>
              </div>
              <button type="submit" className="submit-btn full-width">Confirm Booking</button>
            </form>
          </div>
        )}
      </main>

      {/* Reschedule Modal */}
      {showRescheduleModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Reschedule Appointment</h2>
            <form onSubmit={submitReschedule}>
              <div className="form-group">
                <label>New Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required min={new Date().toISOString().split('T')[0]} />
              </div>
              <div className="form-group">
                <label>New Time Slot</label>
                <select value={time} onChange={(e) => setTime(e.target.value)} required>
                  <option value="">-- Select Time --</option>
                  <option value="09:00-10:00">09:00 - 10:00 AM</option>
                  <option value="10:00-11:00">10:00 - 11:00 AM</option>
                  <option value="11:00-12:00">11:00 - 12:00 PM</option>
                  <option value="14:00-15:00">02:00 - 03:00 PM</option>
                  <option value="15:00-16:00">03:00 - 04:00 PM</option>
                </select>
              </div>
              <div className="button-group">
                <button type="submit" className="submit-btn full-width">Update</button>
                <button type="button" className="neutral-btn full-width" onClick={() => setShowRescheduleModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default PatientDashboard;
