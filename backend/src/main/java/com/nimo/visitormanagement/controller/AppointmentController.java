package com.nimo.visitormanagement.controller;

import com.nimo.visitormanagement.model.Appointment;
import com.nimo.visitormanagement.repository.AppointmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "*")
public class AppointmentController {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @PostMapping("/create")
    public ResponseEntity<Appointment> create(@RequestBody Appointment appointment) {
        // Wir verknüpfen die Besucher-Objekte manuell mit dem Termin-Objekt,
        // damit JPA die Foreign Keys in der DB korrekt setzt.
        if (appointment.getVisitors() != null) {
            appointment.getVisitors().forEach(visitor -> {
                visitor.setAppointment(appointment);
                visitor.setTenantId(appointment.getTenantId());
                visitor.setStatus("PENDING");
            });
        }

        // Dank CascadeType.ALL wird der Termin UND alle Besucher gespeichert
        Appointment saved = appointmentRepository.save(appointment);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}