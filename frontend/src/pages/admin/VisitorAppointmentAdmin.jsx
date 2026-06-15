import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Trash2, Plus } from "lucide-react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue,} from "@/components/ui/select"
import { getTenantId } from "@/lib/utils";

const VisitorAppointmentAdmin = () => { 
    const tenantId = getTenantId();
    const backendUrl = "http://localhost:8080";
    // Standard-Felder, die immer da sein sollen
    const defaultFields = [
        { id: 'title', label: 'Terminbezeichnung', required: true, isDefault: true, inputType: "text" },
        { id: 'date', label: 'Datum', required: true, isDefault: true, inputType: "date"},
        { id: 'timefrom', label: 'Uhrzeit von', required: true, isDefault: true, inputType: "time" },
        { id: 'timeUntil', label: 'Uhrzeit bis', required: true, isDefault: true, inputType: "time" },
        { id: 'host', label: 'Einladende Person', required: true, isDefault: true, inputType: "text" },
        { id: 'hostMail', label: 'Einladende Person E-Mail Adresse', required: true, isDefault: true, inputType: "email" },
    ];

    const defaultFieldsVisitor = [
        { id: 'visitorName', label: 'Name des Besuchers', required: true, isDefault: true, inputType: "text" },
        { id: 'visitorMail', label: 'E-Mail Adresse Besucher', required: true, isDefault: true, inputType: "email" },
        { id: 'visitorCompany', label: 'Firma', required: false, isDefault: true, inputType: "text" },
    ];

    const [customFields, setCustomFields] = useState([]);

    const addField = () => {
        const newField = {
            id: `custom_${tenantId}_${Date.now()}`,
            label: 'Neues Feld',
            required: false,
            isDefault: false,
            inputType: "text"
        };
        setCustomFields([...customFields, newField]);
    };

    const removeField = (id) => {
        setCustomFields(customFields.filter(f => f.id !== id));
    };

    const toggleRequired = (id) => {
        setCustomFields(customFields.map(f =>
            f.id === id ? { ...f, required: !f.required } : f
        ));
    };

    const switchInputType = (id, value) => {
        setCustomFields(customFields.map(f =>
            f.id === id ? {  ...f, inputType : value } : f
        ));
    };

    const [customFieldsVisitor, setCustomFieldsVisitor] = useState([]);

    const addFieldVisitor = () => {
        const newField = {
            id: `customVisitor_${tenantId}_${Date.now()}`,
            label: 'Neues Feld',
            required: false,
            isDefault: false,
            type: "text"
        };
        setCustomFieldsVisitor([...customFieldsVisitor, newField]);
    };

    const removeFieldVisitor = (id) => {
        setCustomFieldsVisitor(customFieldsVisitor.filter(f => f.id !== id));
    };

    const toggleRequiredVisitor = (id) => {
        setCustomFieldsVisitor(customFieldsVisitor.map(f =>
            f.id === id ? { ...f, required: !f.required } : f
        ));
    };

    const saveToDatabase = async () => {
        const fullConfig = {
            appointment: [...defaultFields, ...customFields],
            visitor: [...defaultFieldsVisitor, ...customFieldsVisitor]
        };

        try {
            const response = await fetch(backendUrl + "/api/admin/config", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(fullConfig),
            });

            if (response.ok) {
                alert("Gespeichert! Deine Konfiguration liegt jetzt in der Datenbank.");
            } else {
                alert("Fehler beim Speichern.");
            }
        } catch (error) {
            console.error("Netzwerkfehler:", error);
        }
    };

    useEffect(() => {
        const loadConfig = async () => {
          try {
            const res = await fetch(`${backendUrl}/api/config/${tenantId}`);
            if (!res.ok) return; // z.B. 404 bei erstem Aufruf ohne gespeicherte Config
            const data = await res.json();
            const defaultAppointmentIds = new Set(defaultFields.map(f => f.id));
            const defaultVisitorIds = new Set(defaultFieldsVisitor.map(f => f.id));
            const loadedAppointmentCustom = (data.appointment || []).filter(
              f => !defaultAppointmentIds.has(f.id)
            );
            const loadedVisitorCustom = (data.visitor || []).filter(
              f => !defaultVisitorIds.has(f.id)
            );
            setCustomFields(loadedAppointmentCustom);
            setCustomFieldsVisitor(loadedVisitorCustom);
          } catch (e) {
            console.error("Config laden fehlgeschlagen", e);
          }
        };
        loadConfig();
      }, [backendUrl, tenantId]);




    return (
        <div className="p-10 max-w-4xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Formular-Konfiguration für Besucher-Termine</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">

                    {/* Default Felder (Nur Anzeige) */}
                    <div className="space-y-2">
                        <h3 className="text-sm font-medium text-muted-foreground">Standard-Felder (festgelegt)</h3>
                        {defaultFields.map(field => (
                            <div key={field.id} className="flex items-center gap-4 p-3 bg-secondary/30 rounded-md">
                                <Input value={field.label} disabled className="bg-transparent" />
                                <span className="text-xs text-red-500 italic">Pflichtfeld</span>
                            </div>
                        ))}
                    </div>

                    <hr />

                    {/* Eigene Felder (Editierbar) */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-medium">Zusätzliche Felder für Termine</h3>
                        {customFields.map((field) => (
                            <div key={field.id} className="flex items-center gap-4 p-4 border rounded-lg shadow-sm">
                                <Input
                                    value={field.label}
                                    onChange={(e) => {
                                        const newLabel = e.target.value;
                                        setCustomFields(customFields.map(f => f.id === field.id ? {...f, label: newLabel} : f));
                                    }}
                                    placeholder="Feldname"
                                />

                                <div className="flex items-center gap-2 min-w-[120px]">
                                    <span className="text-xs">Pflicht?</span>
                                    <Switch
                                        checked={field.required}
                                        onCheckedChange={() => toggleRequired(field.id)}
                                    />
                                </div>


                                <div className="flex items-center gap-2 min-w-[120px]">

                                    <span className="text-xs">Typ des Feldes</span>

                                    <Select value={field.inputType || "text"}
                                            onValueChange={(newValue) => switchInputType(field.id, newValue)}>
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Text" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectItem value="text">Text</SelectItem>
                                                <SelectItem value="date">Datum</SelectItem>
                                                <SelectItem value="email">Email</SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </div>


                                <Button variant="ghost" size="icon" onClick={() => removeField(field.id)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </div>
                        ))}
                    </div>

                    <Button onClick={addField} variant="outline" className="w-full border-dashed">
                        <Plus className="mr-2 h-4 w-4" /> Feld hinzufügen für Termin
                    </Button>

                    <br/>
                    <br/>
                    <hr/>

                    <CardHeader>
                        <CardTitle>Eingabefelder für Besuchererfassung</CardTitle>
                    </CardHeader>
                    <div className="space-y-2">
                        <h3 className="text-sm font-medium text-muted-foreground">Standard-Felder Besucher</h3>
                        {defaultFieldsVisitor.map(field => (
                            <div key={field.id} className="flex items-center gap-4 p-3 bg-secondary/30 rounded-md">
                                <Input value={field.label} disabled className="bg-transparent" />
                                {field.required ? (
                                    <span className="text-xs text-red-500 italic">Pflichtfeld</span>
                                ) : (
                                    <span className="text-xs text-muted-foreground italic">Optional</span>
                                )}

                            </div>
                        ))}
                    </div>

                    {/* Eigene Felder (Besucher) */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-medium">Zusätzliche Felder für Besucher</h3>
                        {customFieldsVisitor.map((fieldV) => (
                            <div key={fieldV.id} className="flex items-center gap-4 p-4 border rounded-lg shadow-sm">
                                <Input
                                    value={fieldV.label}
                                    onChange={(e) => {
                                        const newLabel = e.target.value;
                                        setCustomFieldsVisitor(customFieldsVisitor.map(f => f.id === fieldV.id ? {...f, label: newLabel} : f));
                                    }}
                                    placeholder="Feldname"
                                />

                                <div className="flex items-center gap-2 min-w-[120px]">
                                    <span className="text-xs">Pflicht?</span>
                                    <Switch
                                        checked={fieldV.required}
                                        onCheckedChange={() => toggleRequiredVisitor(fieldV.id)}
                                    />
                                </div>

                                <Button variant="ghost" size="icon" onClick={() => removeFieldVisitor(fieldV.id)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </div>
                        ))}
                    </div>

                    <Button onClick={addFieldVisitor} variant="outline" className="w-full border-dashed">
                        <Plus className="mr-2 h-4 w-4" /> Feld hinzufügen für Besucher
                    </Button>


                    <Button className="w-full bg-primary" onClick={saveToDatabase}>
                        Konfiguration speichern
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
};

export default VisitorAppointmentAdmin;