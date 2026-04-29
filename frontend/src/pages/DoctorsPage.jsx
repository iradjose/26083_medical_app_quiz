import { useState, useEffect } from 'react'

function DoctorsPage() {
  const [doctors, setDoctors] = useState([])
  const [fullName, setFullName] = useState('')
  const [specialization, setSpecialization] = useState('')
  const [department, setDepartment] = useState('')
  const [available, setAvailable] = useState(false)
  const [message, setMessage] = useState('')

  const fetchDoctors = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/doctors')
      if (response.ok) {
        const data = await response.json()
        setDoctors(data)
      } else {
        setMessage('Failed to fetch doctors')
      }
    } catch (error) {
      setMessage('Error connecting to server')
    }
  }

  useEffect(() => {
    fetchDoctors()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('http://localhost:8080/api/doctors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ fullName, specialization, department, available })
      })
      if (response.ok) {
        setMessage('Doctor added successfully')
        setFullName('')
        setSpecialization('')
        setDepartment('')
        setAvailable(false)
        fetchDoctors()
      } else {
        setMessage('Failed to add doctor')
      }
    } catch (error) {
      setMessage('Error connecting to server')
    }
  }

  return (
    <div className="page-container">
      <h2>Doctors</h2>
      {message && <div className={message.includes('successfully') ? 'success-message' : 'error-message'}>{message}</div>}
      
      <table className="data-table">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Specialization</th>
            <th>Department</th>
            <th>Available</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map(doctor => (
            <tr key={doctor.id}>
              <td>{doctor.fullName}</td>
              <td>{doctor.specialization}</td>
              <td>{doctor.department}</td>
              <td>{doctor.available ? 'Yes' : 'No'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <form onSubmit={handleSubmit} className="form-container">
        <h3>Add New Doctor</h3>
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Specialization</label>
          <input type="text" value={specialization} onChange={e => setSpecialization(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Department</label>
          <input type="text" value={department} onChange={e => setDepartment(e.target.value)} required />
        </div>
        <div className="form-group checkbox-group">
          <label>Available</label>
          <input type="checkbox" checked={available} onChange={e => setAvailable(e.target.checked)} />
        </div>
        <button type="submit" className="submit-btn">Add Doctor</button>
      </form>
    </div>
  )
}

export default DoctorsPage
