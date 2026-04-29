package auca.clinic.auca.clinic.config;

import auca.clinic.auca.clinic.entity.Appointment;
import auca.clinic.auca.clinic.entity.Doctor;
import auca.clinic.auca.clinic.entity.Patient;
import auca.clinic.auca.clinic.entity.User;
import auca.clinic.auca.clinic.repository.AppointmentRepository;
import auca.clinic.auca.clinic.repository.DoctorRepository;
import auca.clinic.auca.clinic.repository.PatientRepository;
import auca.clinic.auca.clinic.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            // Create Admin
            userRepository.save(new User("admin", "admin123", "ADMIN", null));

            // Create Doctors (Rwandan Names)
            Doctor doc1 = new Doctor();
            doc1.setFullName("Dr. Jean Claude Mugisha");
            doc1.setSpecialization("Cardiology");
            doc1.setDepartment("Heart Center");
            doc1.setAvailable(true);
            doc1 = doctorRepository.save(doc1);

            Doctor doc2 = new Doctor();
            doc2.setFullName("Dr. Alice Mutesi");
            doc2.setSpecialization("Neurology");
            doc2.setDepartment("Brain Center");
            doc2.setAvailable(true);
            doc2 = doctorRepository.save(doc2);

            Doctor doc3 = new Doctor();
            doc3.setFullName("Dr. Eric Kagabo");
            doc3.setSpecialization("Pediatrics");
            doc3.setDepartment("Children Center");
            doc3.setAvailable(true);
            doc3 = doctorRepository.save(doc3);

            Doctor doc4 = new Doctor();
            doc4.setFullName("Dr. Marie Claire Uwase");
            doc4.setSpecialization("Dermatology");
            doc4.setDepartment("Skin Care");
            doc4.setAvailable(true);
            doc4 = doctorRepository.save(doc4);

            Doctor doc5 = new Doctor();
            doc5.setFullName("Dr. Patrick Kamali");
            doc5.setSpecialization("Orthopedics");
            doc5.setDepartment("Bone Center");
            doc5.setAvailable(true);
            doc5 = doctorRepository.save(doc5);

            Doctor doc6 = new Doctor();
            doc6.setFullName("Dr. Emmanuel Nshuti");
            doc6.setSpecialization("General Surgery");
            doc6.setDepartment("Surgery");
            doc6.setAvailable(true);
            doc6 = doctorRepository.save(doc6);

            Doctor doc7 = new Doctor();
            doc7.setFullName("Dr. Chantal Uwamaliya");
            doc7.setSpecialization("Psychiatry");
            doc7.setDepartment("Mental Health");
            doc7.setAvailable(true);
            doc7 = doctorRepository.save(doc7);

            Doctor doc8 = new Doctor();
            doc8.setFullName("Dr. Thierry Bizimana");
            doc8.setSpecialization("Ophthalmology");
            doc8.setDepartment("Eye Center");
            doc8.setAvailable(true);
            doc8 = doctorRepository.save(doc8);

            Doctor doc9 = new Doctor();
            doc9.setFullName("Dr. Nadine Mutoni");
            doc9.setSpecialization("Gynecology");
            doc9.setDepartment("Women's Health");
            doc9.setAvailable(true);
            doc9 = doctorRepository.save(doc9);

            Doctor doc10 = new Doctor();
            doc10.setFullName("Dr. Fabrice Rukundo");
            doc10.setSpecialization("Oncology");
            doc10.setDepartment("Cancer Center");
            doc10.setAvailable(true);
            doc10 = doctorRepository.save(doc10);

            userRepository.save(new User("doctor1", "doc123", "DOCTOR", doc1.getId()));
            userRepository.save(new User("doctor2", "doc123", "DOCTOR", doc2.getId()));
            userRepository.save(new User("doctor3", "doc123", "DOCTOR", doc3.getId()));
            userRepository.save(new User("doctor4", "doc123", "DOCTOR", doc4.getId()));
            userRepository.save(new User("doctor5", "doc123", "DOCTOR", doc5.getId()));
            userRepository.save(new User("doctor6", "doc123", "DOCTOR", doc6.getId()));
            userRepository.save(new User("doctor7", "doc123", "DOCTOR", doc7.getId()));
            userRepository.save(new User("doctor8", "doc123", "DOCTOR", doc8.getId()));
            userRepository.save(new User("doctor9", "doc123", "DOCTOR", doc9.getId()));
            userRepository.save(new User("doctor10", "doc123", "DOCTOR", doc10.getId()));

            // Create Patients (Rwandan Names)
            Patient pat1 = new Patient("Innocent Hakizimana", "innocent@example.com");
            pat1 = patientRepository.save(pat1);

            Patient pat2 = new Patient("Grace Iradukunda", "grace@example.com");
            pat2 = patientRepository.save(pat2);

            Patient pat3 = new Patient("Bosco Ndayisaba", "bosco@example.com");
            pat3 = patientRepository.save(pat3);

            Patient pat4 = new Patient("Sandrine Uwamahoro", "sandrine@example.com");
            pat4 = patientRepository.save(pat4);

            Patient pat5 = new Patient("Olivier Nshimiyimana", "olivier@example.com");
            pat5 = patientRepository.save(pat5);

            Patient pat6 = new Patient("Aline Murekatete", "aline@example.com");
            pat6 = patientRepository.save(pat6);

            Patient pat7 = new Patient("Christian Niyonzima", "christian@example.com");
            pat7 = patientRepository.save(pat7);

            Patient pat8 = new Patient("Diane Umutoni", "diane@example.com");
            pat8 = patientRepository.save(pat8);

            Patient pat9 = new Patient("Kevin Gatera", "kevin@example.com");
            pat9 = patientRepository.save(pat9);

            Patient pat10 = new Patient("Yvette Uwimana", "yvette@example.com");
            pat10 = patientRepository.save(pat10);

            userRepository.save(new User("patient1", "pat123", "PATIENT", pat1.getId()));
            userRepository.save(new User("patient2", "pat123", "PATIENT", pat2.getId()));
            userRepository.save(new User("patient3", "pat123", "PATIENT", pat3.getId()));
            userRepository.save(new User("patient4", "pat123", "PATIENT", pat4.getId()));
            userRepository.save(new User("patient5", "pat123", "PATIENT", pat5.getId()));
            userRepository.save(new User("patient6", "pat123", "PATIENT", pat6.getId()));
            userRepository.save(new User("patient7", "pat123", "PATIENT", pat7.getId()));
            userRepository.save(new User("patient8", "pat123", "PATIENT", pat8.getId()));
            userRepository.save(new User("patient9", "pat123", "PATIENT", pat9.getId()));
            userRepository.save(new User("patient10", "pat123", "PATIENT", pat10.getId()));

            // Create Mock Appointment
            Appointment appt1 = new Appointment();
            appt1.setPatientId(pat1.getId());
            appt1.setPatientName(pat1.getFullName());
            appt1.setDoctorId(doc1.getId());
            appt1.setAppointmentDate(LocalDate.now().plusDays(2));
            appt1.setTimeSlot("10:00-11:00");
            appt1.setStatus("PENDING");
            appointmentRepository.save(appt1);
            
            System.out.println("Test Data Seeded with Rwandan Names!");
        }
    }
}
