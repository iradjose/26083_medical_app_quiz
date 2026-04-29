import { useState, useEffect } from 'react';
import { Globe, Stethoscope, Users } from 'lucide-react';

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  
  // Data States
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  
  // Search State
  const [searchQuery, setSearchQuery] = useState('');

  // Form States
  const [showDoctorModal, setShowDoctorModal] = useState(false);
  const [currentDoctor, setCurrentDoctor] = useState({ fullName: '', specialization: '', department: '', available: true });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    if (activeTab === 'overview') {
      const res = await fetch('http://localhost:8080/api/appointments');
      setAppointments(await res.json());
    } else if (activeTab === 'doctors') {
      const res = await fetch('http://localhost:8080/api/admin/doctors');
      setDoctors(await res.json());
    } else if (activeTab === 'patients') {
      const res = await fetch('http://localhost:8080/api/admin/patients');
      setPatients(await res.json());
    }
  };

  const handleSearch = async (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.length > 0) {
      const res = await fetch(`http://localhost:8080/api/admin/patients/search?q=${q}`);
      setPatients(await res.json());
    } else {
      fetchData(); // reload all
    }
  };

  const saveDoctor = async (e) => {
    e.preventDefault();
    const url = currentDoctor.id 
      ? `http://localhost:8080/api/admin/doctors/${currentDoctor.id}`
      : 'http://localhost:8080/api/admin/doctors';
    const method = currentDoctor.id ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(currentDoctor)
    });
    
    setShowDoctorModal(false);
    setCurrentDoctor({ fullName: '', specialization: '', department: '', available: true });
    fetchData();
  };

  const deleteDoctor = async (id) => {
    if (confirm('Are you sure you want to delete this doctor?')) {
      await fetch(`http://localhost:8080/api/admin/doctors/${id}`, { method: 'DELETE' });
      fetchData();
    }
  };

  const deletePatient = async (id) => {
    if (confirm('Are you sure you want to delete this patient?')) {
      await fetch(`http://localhost:8080/api/admin/patients/${id}`, { method: 'DELETE' });
      fetchData();
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <ul className="sidebar-menu">
          <li className={`sidebar-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            <Globe size={20} /> Overview
          </li>
          <li className={`sidebar-item ${activeTab === 'doctors' ? 'active' : ''}`} onClick={() => setActiveTab('doctors')}>
            <Stethoscope size={20} /> Manage Doctors
          </li>
          <li className={`sidebar-item ${activeTab === 'patients' ? 'active' : ''}`} onClick={() => setActiveTab('patients')}>
            <Users size={20} /> Manage Patients
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        
        {activeTab === 'overview' && (
          <div className="dashboard-card">
            <h2>System Overview</h2>
            <p>Welcome to the administration panel. Use the sidebar to manage entities.</p>
            <h3 className="mt-4">All Platform Appointments</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor ID</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(a => (
                  <tr key={a.id}>
                    <td>{a.patientName}</td>
                    <td>{a.doctorId}</td>
                    <td>{a.appointmentDate}</td>
                    <td>{a.timeSlot}</td>
                    <td><span className={`badge ${a.status?.toLowerCase()}`}>{a.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'doctors' && (
          <div className="dashboard-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Manage Doctors</h2>
              <button className="submit-btn" onClick={() => {
                setCurrentDoctor({ fullName: '', specialization: '', department: '', available: true });
                setShowDoctorModal(true);
              }}>+ Add Doctor</button>
            </div>
            
            <table className="data-table mt-4">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Specialization</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map(d => (
                  <tr key={d.id}>
                    <td>{d.fullName}</td>
                    <td>{d.specialization}</td>
                    <td>{d.department}</td>
                    <td>{d.available ? 'Available' : 'Busy'}</td>
                    <td>
                      <div className="button-group" style={{marginTop: 0}}>
                        <button className="action-btn" onClick={() => { setCurrentDoctor(d); setShowDoctorModal(true); }}>Edit</button>
                        <button className="cancel-btn" onClick={() => deleteDoctor(d.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="dashboard-card">
            <h2>Manage Patients</h2>
            <div className="search-bar">
              <input 
                type="text" 
                placeholder="Search patients by name or email (Live Elastic Search)..." 
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients.map(p => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.fullName}</td>
                    <td>{p.email}</td>
                    <td>
                      <button className="cancel-btn" onClick={() => deletePatient(p.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </main>

      {/* Doctor Modal */}
      {showDoctorModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{currentDoctor.id ? 'Edit Doctor' : 'Add New Doctor'}</h2>
            <form onSubmit={saveDoctor}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" value={currentDoctor.fullName} onChange={e => setCurrentDoctor({...currentDoctor, fullName: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Specialization</label>
                <input type="text" value={currentDoctor.specialization} onChange={e => setCurrentDoctor({...currentDoctor, specialization: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Department</label>
                <input type="text" value={currentDoctor.department} onChange={e => setCurrentDoctor({...currentDoctor, department: e.target.value})} required />
              </div>
              <div className="form-group" style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
                <input type="checkbox" style={{width: 'auto'}} checked={currentDoctor.available} onChange={e => setCurrentDoctor({...currentDoctor, available: e.target.checked})} />
                <label style={{marginBottom: 0}}>Is Available?</label>
              </div>
              <div className="button-group">
                <button type="submit" className="submit-btn full-width">Save</button>
                <button type="button" className="neutral-btn full-width" onClick={() => setShowDoctorModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;
