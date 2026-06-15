package com.nimo.visitormanagement.repository;

import com.nimo.visitormanagement.model.TenantConfig;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface TenantConfigRepository extends JpaRepository<TenantConfig, Long> {
    // Hilft uns später, die Konfiguration für eine bestimmte Firma zu finden
    Optional<TenantConfig> findByTenantId(String tenantId);
}