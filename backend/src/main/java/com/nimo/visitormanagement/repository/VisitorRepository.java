package com.nimo.visitormanagement.repository;

import com.nimo.visitormanagement.model.Visitor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface VisitorRepository extends JpaRepository<Visitor, Long> {
    // Hier können wir später nach Besuchern suchen, die heute da sind
    List<Visitor> findByTenantIdAndAppointmentDate(String tenantId, LocalDate date);
}