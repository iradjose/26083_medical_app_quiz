import { useState, useEffect } from 'react'

function AppointmentsPage() {
  const [appointments, setAppointments] = useState([])
  const [doctors, setDoctors] = useState([])
  
  const [patientName, setPatientName] = useState('')
  const [patientId, setPatientId] = useState('')
  const [doctorId, setDoctorId] = useState('')
  const [appointmentDate, setAppointmentDate] = useState('')
  const [timeSlot, setTimeSlot] = useState('')
  
  const [message, setMessage] = useState('')

  const fetchData = async () => {
    try {
      const [doctorsRes, appointmentsRes] = await Promise.all([
        fetch('http://localhost:8080/api/doctors'),
        fetch('http://localhost:8080/api/appointments')
      ])
      
      if (doctorsRes.ok && appointmentsRes.ok) {
        const doctorsData = await doctorsRes.json()
        const appointmentsData = await appointmentsRes.json()
        
        setDoctors(doctorsData)
        setAppointments(appointmentsData)
      } else {
        setMessage('Failed to fetch data')
      }
    } catch (error) {
      setMessage('Error connecting to server')
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('http://localhost:8080/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          patientName,
          patientId,
          doctorId: parseInt(doctorId),
          appointmentDate,
          timeSlot
        })
      })
      
      if (response.ok) {
        setMessage('Appointment booked successfully')
        setPatientName('')
        setPatientId('')
        setDoctorId('')
        setAppointmentDate('')
        setTimeSlot('')
        fetchData()
      } else {
        setMessage('Failed to book appointment')
      }
    } catch (error) {
      setMessage('Error connecting to server')
    }
  }

  const handleCancel = async (id) => {
    try {
      const response = await fetch(`http://localhost:8080/api/appointments/${id}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        setAppointments(appointments.filter(app => app.id !== id))
        setMessage('Appointment cancelled successfully')
      } else {
        setMessage('Failed to cancel appointment')
      }
    } catch (error) {
      setMessage('Error connecting to server')
    }
  }

  return (
    <div className="page-container">
      <h2>Appointments</h2>
      {message && <div className={message.includes('successfully') ? 'success-message' : 'error-message'}>{message}</div>}
      
      <form onSubmit={handleSubmit} className="form-container">
        <h3>Book Appointment</h3>
        <div className="form-group">
          <label>Patient Name</label>
          <input type="text" value={patientName} onChange={e => setPatientName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Patient ID</label>
          <input type="text" value={patientId} onChange={e => setPatientId(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Doctor</label>
          <select value={doctorId} onChange={e => setDoctorId(e.target.value)} required>
            <option value="">Select Doctor</option>
            {doctors.map(doc => (
              <option key={doc.id} value={doc.id}>{doc.fullName} - {doc.specialization}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Appointment Date</label>
          <input type="date" value={appointmentDate} onChange={e => setAppointmentDate(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Time Slot</label>
          <select value={timeSlot} onChange={e => setTimeSlot(e.target.value)} required>
            <option value="">Select Time Slot</option>
            <option value="08:00-09:00">08:00-09:00</option>
            <option value="10:00-11:00">10:00-11:00</option>
            <option value="14:00-15:00">14:00-15:00</option>
          </select>
        </div>
        <button type="submit" className="submit-btn">Book Appointment</button>
      </form>

      <table className="data-table">
        <thead>
          <tr>
            <th>Patient Name</th>
            <th>Patient ID</th>
            <th>Doctor ID</th>
            <th>Date</th>
            <th>Time Slot</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map(appointment => (
            <tr key={appointment.id}>
              <td>{appointment.patientName}</td>
              <td>{appointment.patientId}</td>
              <td>{appointment.doctorId}</td>
              <td>{appointment.appointmentDate}</td>
              <td>{appointment.timeSlot}</td>
              <td>
                <button onClick={() => handleCancel(appointment.id)} className="cancel-btn">Cancel</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AppointmentsPage
