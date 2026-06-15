import React, { useState, useEffect } from 'react';
import { getTenantId } from "@/lib/utils";
import { validateField } from "@/lib/utils"
import { handleCreateAppointment } from "@/lib/utils"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";

const AppointmentNew = () => {
    const [config, setConfig] = useState(null);
    const [formData, setFormData] = useState({});
    const [visitors, setVisitors] = useState([
      { id: Date.now(), data: {} } // Wir starten mit einem leeren Besucher
    ]); // Array für die Personen
    const [errors, setErrors] = useState({});
    const [visitorCount, setVisitorCount] = useState(1);
    const tenantId = getTenantId();

    const [isSubmitting, setIsSubmitting] = useState(false); // Der "Wächter" gegen Doppel-Klicks

    


      const handleSubmit = async (event) => {
        // Verhindert, dass der Browser die Seite neu lädt (Standard-Verhalten von Forms)
        event.preventDefault();

        if (isSubmitting) return; // Sicherheits-Check

        setIsSubmitting(true); // Button deaktivieren

        // Wir extrahieren nur die 'data' Objekte aus unserem visitors-State
        const finalVisitors = visitors.map(v => v.data);

        const payload = {
          ...formData,
          tenantId: getTenantId(),
          visitors: finalVisitors
        };

        try {
          // Dein Aufruf an die utils-Funktion (oder direkt fetch)
          await handleCreateAppointment(payload);
          alert("Termin erfolgreich erstellt!");
          // ToDo: State leeren oder den Nutzer weiterleiten
        } catch (error) {
          alert("Fehler beim Speichern!");
        } finally {
          setIsSubmitting(false); // Button wieder freigeben (egal ob Erfolg oder Fehler)
        }
      };


    /* Neuen Besucher hinzufügen */
    const addVisitor = () => {
      setVisitors([...visitors, { id: Date.now(), data: {} }]);
    };

    /* Besucher an Hand von id (Zeitstempel) löschen */
    const removeVisitor = (id) => {
      // Wir behalten alle Besucher, außer den mit der übergebenen ID
      // Verhindert auch, dass der letzte Besucher gelöscht wird (optional)
      if (visitors.length > 1) {
        setVisitors(visitors.filter(v => v.id !== id));
      }
    };

    /* Besucher Daten updaten */
    const updateVisitorData = (id, fieldId, value) => {
      setVisitors(visitors.map(v =>
        v.id === id ? { ...v, data: { ...v.data, [fieldId]: value } } : v
      ));
    };



    useEffect(() => {
        // 1. Config vom Backend laden
        fetch(`http://localhost:8080/api/config/${tenantId}`)
            .then(res => res.json())
            .then(data => setConfig(data));
    }, [tenantId]);

    if (!config) {
        return <div className="p-10 text-center">Lade Konfiguration...</div>;
    }
    //if (!config) <p>Lade Konfiguration für {tenantId}...</p>;
    console.log('tenant ID: ' + tenantId);

    return (
        <form onSubmit={handleSubmit}>
            <div className="p-8 max-w-3xl mx-auto space-y-8">
                <Card>
                    <CardHeader><CardTitle>Neuen Termin planen ({tenantId})</CardTitle></CardHeader>
                    <CardContent className="space-y-4">

                        {/* Dynamische Termin-Felder */}
                        {config.appointment.map(field => (
                            <div key={field.id} className="space-y-1">
                                <Label className={errors[field.id] ? "text-red-500" : ""}>
                                    {field.label} {field.required && "*"}
                                </Label>
                                <Input
                                    placeholder={field.label}
                                    required={field.required}
                                    type={field.inputType}
                                    value={formData[field.id] || ""}
                                    // Wenn der Nutzer tippt: Wert speichern und Fehler für dieses Feld ausblenden
                                    onChange={(e) => {
                                        setFormData({...formData, [field.id]: e.target.value});
                                        if (errors[field.id]) {
                                            setErrors({...errors, [field.id]: null});
                                        }
                                    }}
                                    // Wenn der Nutzer das Feld verlässt: Validierung ausführen
                                    onBlur={(e) => {
                                        const error = validateField(field, e.target.value);
                                        setErrors(prev => ({ ...prev, [field.id]: error }));
                                    }}
                                    // Kleiner optischer Bonus: Roter Rand bei Fehler
                                    className={errors[field.id] ? "border-red-500 focus-visible:ring-red-500" : ""}
                                />
                                {/* Hier wird der Fehlertext angezeigt, falls einer existiert */}
                                {errors[field.id] && (
                                    <span className="text-xs text-red-500 font-medium">{errors[field.id]}</span>
                                )}
                            </div>
                        ))}

                        <hr />

                        {/* Steuerung der Besucher-Anzahl jetzt neu über Add/remove Workflow.
                        <div className="space-y-1">
                            <Label>Anzahl der Besucher</Label>
                            <Input
                                type="number"
                                value={visitorCount}
                                onChange={(e) => setVisitorCount(Math.max(1, parseInt(e.target.value) || 1))}
                            />
                        </div> */}

                        {/* Dynamische Besucher-Blöcke */}
                       <div className="space-y-4">
                         {visitors.map((visitor, index) => (
                           <Card key={visitor.id} className="bg-secondary/10 relative">
                             {/* Lösch-Button oben rechts (nur wenn mehr als ein Besucher da ist) */}
                             {visitors.length > 1 && (
                               <Button
                                 variant="ghost"
                                 size="icon"
                                 className="absolute top-2 right-2 text-destructive hover:bg-destructive/10"
                                 onClick={() => removeVisitor(visitor.id)}
                               >
                                 <Trash2 className="h-4 w-4" />
                               </Button>
                             )}

                             <CardHeader className="py-3 text-sm font-bold">
                               Besucher {index + 1}
                             </CardHeader>

                             <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                               {config.visitor.map(field => (
                                 <div key={field.id} className="space-y-1">
                                   <Label className="text-xs">{field.label}</Label>
                                   <Input
                                     className="bg-background"
                                     placeholder={field.label}
                                     type={field.inputType}
                                     onChange={(e) => updateVisitorData(visitor.id, field.id, e.target.value)}
                                   />
                                 </div>
                               ))}
                             </CardContent>
                           </Card>
                         ))}

                         {/* Button zum Hinzufügen */}
                         <Button
                           type="button"
                           variant="outline"
                           className="w-full border-dashed py-6"
                           onClick={addVisitor}
                         >
                           <Plus className="mr-2 h-4 w-4" /> Weiteren Besucher erfassen
                         </Button>
                       </div>

                        <Button className="w-full" type="submit" disabled={isSubmitting}>{isSubmitting ? "Wird gespeichert..." : "Termin erstellen"}</Button>
                    </CardContent>
                </Card>
            </div>
        </form>
    );
};

export default AppointmentNew;