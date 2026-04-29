package auca.clinic.auca.clinic.controller;

import auca.clinic.auca.clinic.entity.Appointment;
import auca.clinic.auca.clinic.repository.AppointmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:5173")
public class AppointmentController {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @GetMapping
    public ResponseEntity<List<Appointment>> getAllAppointments() {
        return new ResponseEntity<>(appointmentRepository.findAll(), HttpStatus.OK);
    }

    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<Appointment>> getAppointmentsByDoctor(@PathVariable Long doctorId) {
        return new ResponseEntity<>(appointmentRepository.findByDoctorId(doctorId), HttpStatus.OK);
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Appointment>> getAppointmentsByPatient(@PathVariable Long patientId) {
        return new ResponseEntity<>(appointmentRepository.findByPatientId(patientId), HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<Appointment> createAppointment(@RequestBody Appointment appointment) {
        appointment.setStatus("PENDING");
        Appointment savedAppointment = appointmentRepository.save(appointment);
        return new ResponseEntity<>(savedAppointment, HttpStatus.CREATED);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Appointment> updateAppointmentStatus(@PathVariable Long id, @RequestBody Appointment appointmentDetails) {
        Optional<Appointment> appointmentData = appointmentRepository.findById(id);

        if (appointmentData.isPresent()) {
            Appointment appointment = appointmentData.get();
            appointment.setStatus(appointmentDetails.getStatus());
            appointment.setDoctorNotes(appointmentDetails.getDoctorNotes());
            return new ResponseEntity<>(appointmentRepository.save(appointment), HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<HttpStatus> deleteAppointment(@PathVariable Long id) {
        try {
            if (appointmentRepository.existsById(id)) {
                appointmentRepository.deleteById(id);
                return new ResponseEntity<>(HttpStatus.NO_CONTENT);
            } else {
                return new ResponseEntity<>(HttpStatus.NOT_FOUND);
            }
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<Appointment> cancelAppointment(@PathVariable Long id) {
        Optional<Appointment> appointmentData = appointmentRepository.findById(id);
        if (appointmentData.isPresent()) {
            Appointment appointment = appointmentData.get();
            appointment.setStatus("CANCELED");
            return new ResponseEntity<>(appointmentRepository.save(appointment), HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PutMapping("/{id}/reschedule")
    public ResponseEntity<Appointment> rescheduleAppointment(@PathVariable Long id, @RequestBody Appointment newDetails) {
        Optional<Appointment> appointmentData = appointmentRepository.findById(id);
        if (appointmentData.isPresent()) {
            Appointment appointment = appointmentData.get();
            appointment.setAppointmentDate(newDetails.getAppointmentDate());
            appointment.setTimeSlot(newDetails.getTimeSlot());
            appointment.setStatus("PENDING");
            appointment.setDoctorNotes(null); // Clear previous notes
            return new ResponseEntity<>(appointmentRepository.save(appointment), HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}
