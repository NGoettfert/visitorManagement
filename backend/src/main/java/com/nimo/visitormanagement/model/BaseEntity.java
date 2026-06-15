package com.nimo.visitormanagement.model;

import jakarta.persistence.*;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@MappedSuperclass // Wichtig: Sagt JPA, dass dies nur eine Vorlage ist, keine eigene Tabelle
public abstract class BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID) // UUIDs sind für SaaS sicherer als fortlaufende Nummern
    @Column(name = "id", updatable = false, nullable = false)
    private UUID id;

    @Setter
    @Column(name = "tenant_id", nullable = false, updatable = false)
    private String tenantId;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Setter
    @Column(columnDefinition = "text") // Wir nutzen vorerst text für maximale Kompatibilität
    private String formConfiguration;

    // Getter und Setter
    public UUID getId() { return id; }
    public String getTenantId() { return tenantId; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public String getFormConfiguration() {return formConfiguration;}
}
