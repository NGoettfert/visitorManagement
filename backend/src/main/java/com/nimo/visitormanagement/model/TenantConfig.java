package com.nimo.visitormanagement.model;

import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

@Entity
@Table(name = "tenant_configs")
public class TenantConfig extends BaseEntity {
    // Hier speichern wir die dynamischen Felder als JSON
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "form_configuration", columnDefinition = "jsonb")
    private String formConfiguration;

    public String getFormConfiguration() {
        return formConfiguration;
    }

    public void setFormConfiguration(String formConfiguration) {
        this.formConfiguration = formConfiguration;
    }

}
