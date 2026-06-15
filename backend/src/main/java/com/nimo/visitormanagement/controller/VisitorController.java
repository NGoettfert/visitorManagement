package com.nimo.visitormanagement.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/visitors")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class VisitorController {

    @GetMapping("/today")
    public List<Map<String, String>> getTodayVisitors() {
        // Später kommen diese Daten aus der Datenbank
        return List.of(
                Map.of("name", "Max Mustermann", "company", "Beispiel GmbH"),
                Map.of("name", "Erika Musterfrau", "company", "Test AG")
        );
    }

    @GetMapping("/appointmentnew")
    public String getAppointmentNewVisitor() {
        return "appointmentnew";
    }
}