package auca.clinic.auca.clinic.controller;

import auca.clinic.auca.clinic.entity.Doctor;
import auca.clinic.auca.clinic.entity.Patient;
import auca.clinic.auca.clinic.entity.User;
import auca.clinic.auca.clinic.repository.DoctorRepository;
import auca.clinic.auca.clinic.repository.PatientRepository;
import auca.clinic.auca.clinic.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private UserRepository userRepository;

    // ----- DOCTOR CRUD -----

    @GetMapping("/doctors")
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    @PostMapping("/doctors")
    public ResponseEntity<Doctor> createDoctor(@RequestBody Doctor doctor) {
        Doctor savedDoctor = doctorRepository.save(doctor);
        // Automatically create a user login for the doctor
        String tempUsername = doctor.getFullName().toLowerCase().replace(" ", "") + savedDoctor.getId();
        userRepository.save(new User(tempUsername, "doc123", "DOCTOR", savedDoctor.getId()));
        return new ResponseEntity<>(savedDoctor, HttpStatus.CREATED);
    }

    @PutMapping("/doctors/{id}")
    public ResponseEntity<Doctor> updateDoctor(@PathVariable Long id, @RequestBody Doctor doctorDetails) {
        Optional<Doctor> optionalDoctor = doctorRepository.findById(id);
        if (optionalDoctor.isPresent()) {
            Doctor existingDoctor = optionalDoctor.get();
            existingDoctor.setFullName(doctorDetails.getFullName());
            existingDoctor.setSpecialization(doctorDetails.getSpecialization());
            existingDoctor.setDepartment(doctorDetails.getDepartment());
            existingDoctor.setAvailable(doctorDetails.isAvailable());
            return new ResponseEntity<>(doctorRepository.save(existingDoctor), HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @DeleteMapping("/doctors/{id}")
    public ResponseEntity<Void> deleteDoctor(@PathVariable Long id) {
        doctorRepository.deleteById(id);
        // Note: For simplicity we are not deleting the User record here, but in a real app we would.
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    // ----- PATIENT CRUD -----

    @GetMapping("/patients")
    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    @PostMapping("/patients")
    public ResponseEntity<Patient> createPatient(@RequestBody Patient patient) {
        Patient savedPatient = patientRepository.save(patient);
        String tempUsername = patient.getFullName().toLowerCase().replace(" ", "") + savedPatient.getId();
        userRepository.save(new User(tempUsername, "pat123", "PATIENT", savedPatient.getId()));
        return new ResponseEntity<>(savedPatient, HttpStatus.CREATED);
    }

    @PutMapping("/patients/{id}")
    public ResponseEntity<Patient> updatePatient(@PathVariable Long id, @RequestBody Patient patientDetails) {
        Optional<Patient> optionalPatient = patientRepository.findById(id);
        if (optionalPatient.isPresent()) {
            Patient existingPatient = optionalPatient.get();
            existingPatient.setFullName(patientDetails.getFullName());
            existingPatient.setEmail(patientDetails.getEmail());
            return new ResponseEntity<>(patientRepository.save(existingPatient), HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @DeleteMapping("/patients/{id}")
    public ResponseEntity<Void> deletePatient(@PathVariable Long id) {
        patientRepository.deleteById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    // ----- LIVE SEARCH ("ELASTIC SEARCH" EQUIVALENT) -----
    
    @GetMapping("/patients/search")
    public ResponseEntity<List<Patient>> searchPatients(@RequestParam("q") String query) {
        // Implement fuzzy search
        List<Patient> results = patientRepository.searchPatients(query);
        return new ResponseEntity<>(results, HttpStatus.OK);
    }
}
