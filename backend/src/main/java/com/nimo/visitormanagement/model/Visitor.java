package com.nimo.visitormanagement.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Getter;
import lombok.Setter;

@Entity
public class Visitor extends BaseEntity {
    @Getter @Setter
    private String name;
    @Getter @Setter
    private String email;
    @Getter @Setter
    private String company;
    @Getter @Setter
    private String status = "PENDING";

    @Getter @Setter
    @ManyToOne
    @JoinColumn(name = "appointment_id", nullable = false)
    @JsonIgnore // Verhindert Endlosschleifen beim JSON-Export
    private Appointment appointment;

    @Getter @Setter
    @Column(columnDefinition = "TEXT")
    private String additionalData;


}
