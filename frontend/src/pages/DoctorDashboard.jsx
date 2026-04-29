import { useState, useEffect } from 'react';
import { Inbox, FolderHeart } from 'lucide-react';

function DoctorDashboard({ user }) {
  const [activeTab, setActiveTab] = useState('pending');
  const [appointments, setAppointments] = useState([]);
  
  // Review Modal States
  const [showModal, setShowModal] = useState(false);
  const [selectedAppt, setSelectedAppt] = useState(null);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    const res = await fetch(`http://localhost:8080/api/appointments/doctor/${user.referenceId}`);
    if (res.ok) setAppointments(await res.json());
  };

  const openReview = (appt) => {
    setSelectedAppt(appt);
    setNotes(appt.doctorNotes || '');
    setShowModal(true);
  };

  const handleStatusUpdate = async (status) => {
    await fetch(`http://localhost:8080/api/appointments/${selectedAppt.id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, doctorNotes: notes })
    });
    setShowModal(false);
    fetchAppointments();
  };

  const pendingAppts = appointments.filter(a => a.status === 'PENDING');
  const historyAppts = appointments.filter(a => a.status !== 'PENDING');

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <ul className="sidebar-menu">
          <li className={`sidebar-item ${activeTab === 'pending' ? 'active' : ''}`} onClick={() => setActiveTab('pending')}>
            <Inbox size={20} /> Pending Requests ({pendingAppts.length})
          </li>
          <li className={`sidebar-item ${activeTab === 'history' ? 'active' : ''}`} onClick={() => setActiveTab('history')}>
            <FolderHeart size={20} /> History & Accepted
          </li>
        </ul>
      </aside>

      <main className="main-content">
        {activeTab === 'pending' && (
          <div className="dashboard-card">
            <h2>Pending Appointments</h2>
            <p style={{marginBottom: '1rem', color: '#65676B'}}>Review and accept or decline patient requests.</p>
            {pendingAppts.length === 0 ? (
              <p>No pending appointments at this time.</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingAppts.map(a => (
                    <tr key={a.id}>
                      <td>{a.patientName}</td>
                      <td>{a.appointmentDate}</td>
                      <td>{a.timeSlot}</td>
                      <td>
                        <button className="submit-btn" onClick={() => openReview(a)}>Review</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="dashboard-card">
            <h2>Appointment History</h2>
            <p style={{marginBottom: '1rem', color: '#65676B'}}>Past and confirmed appointments.</p>
            {historyAppts.length === 0 ? (
              <p>No history available.</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>My Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {historyAppts.map(a => (
                    <tr key={a.id}>
                      <td>{a.patientName}</td>
                      <td>{a.appointmentDate}</td>
                      <td>{a.timeSlot}</td>
                      <td><span className={`badge ${a.status?.toLowerCase()}`}>{a.status}</span></td>
                      <td>{a.doctorNotes || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </main>

      {/* Review Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Review Appointment</h2>
            <div style={{marginBottom: '1.5rem', padding: '1rem', backgroundColor: '#F0F2F5', borderRadius: '8px'}}>
              <p><strong>Patient:</strong> {selectedAppt.patientName}</p>
              <p><strong>Date:</strong> {selectedAppt.appointmentDate}</p>
              <p><strong>Time:</strong> {selectedAppt.timeSlot}</p>
            </div>
            
            <div className="form-group">
              <label>Doctor's Notes (Optional)</label>
              <textarea 
                rows="4" 
                value={notes} 
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Provide instructions, preparation steps, or reasons for declining..."
              />
            </div>
            
            <div className="button-group" style={{marginTop: '2rem'}}>
              <button className="submit-btn full-width" onClick={() => handleStatusUpdate('ACCEPTED')}>Accept</button>
              <button className="cancel-btn full-width" onClick={() => handleStatusUpdate('DECLINED')}>Decline</button>
            </div>
            <div className="text-center mt-4">
              <button className="neutral-btn" onClick={() => setShowModal(false)}>Close Without Saving</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DoctorDashboard;
