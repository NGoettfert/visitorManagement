package com.nimo.visitormanagement.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Appointment extends BaseEntity {
    @Getter @Setter
    private String title;
    @Getter @Setter
    private LocalDate date;
    @Getter @Setter
    private LocalTime timeFrom;
    @Getter @Setter
    private LocalTime timeUntil;
    @Getter @Setter
    private String host;
    @Getter @Setter
    private String hostMail;


    @Column(columnDefinition = "TEXT")
    private String additionalData; // Das JSON der Custom Fields

    @Getter @Setter
    @OneToMany(mappedBy = "appointment", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Visitor> visitors = new ArrayList<>();


}