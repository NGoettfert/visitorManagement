package com.nimo.visitormanagement.controller;

import com.nimo.visitormanagement.repository.TenantConfigRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/config")
@CrossOrigin(origins = "*") // Erlaubt den Zugriff von allen (Sub-)Domains
public class ConfigController {

    @Autowired
    private TenantConfigRepository repository;

    @GetMapping("/{tenantId}")
    public ResponseEntity<String> getConfig(@PathVariable String tenantId) {
        // Wir suchen in der DB nach dem Tenant (z.B. "tenant1")
        return repository.findByTenantId(tenantId)
                .map(config -> ResponseEntity.ok()
                        .header("Content-Type", "application/json") // Damit der Browser weiß: Das ist JSON!
                        .body(config.getFormConfiguration()))
                .orElse(ResponseEntity.notFound().build());
    }
}
