package com.nimo.visitormanagement.controller;

import com.nimo.visitormanagement.model.TenantConfig;
import com.nimo.visitormanagement.repository.TenantConfigRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {"http://localhost:5173", "http://t1.localhost:5173"})
public class AdminController {

    @Autowired
    private TenantConfigRepository repository;

    @PostMapping("/config")
    public ResponseEntity<String> saveConfig(@RequestBody String jsonConfig) {
        System.out.println("Save Config: " + jsonConfig);

        // Wir suchen eine bestehende Config oder legen eine neue an (Dummy Tenant "T1")
        TenantConfig config = repository.findByTenantId("t1")
                .orElse(new TenantConfig());

        config.setTenantId("t1");
        config.setFormConfiguration(jsonConfig);

        repository.save(config);
        return ResponseEntity.ok("Konfiguration erfolgreich gespeichert!");
    }

    @GetMapping("/api/config/{tenantId}")
    public ResponseEntity<String> getConfig(@PathVariable String tenantId) {
        return repository.findByTenantId(tenantId)
                .map(config -> ResponseEntity.ok(config.getFormConfiguration()))
                .orElse(ResponseEntity.notFound().build());
    }
}