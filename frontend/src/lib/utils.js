import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/*
    Subdomain auslesen, um Firma zu erkennen.
 */
export const getTenantId = () => {
  const host = window.location.hostname; // z.B. tenant1.localhost
  const parts = host.split('.');
  if (parts.length > 1 && parts[0] !== 'localhost') {
    return parts[0]; // Gibt "tenant1" zurück
  }
  return "default"; // Fallback
};

/*
  Formfield Validation
 */
export const validateField = (field, value) => {
  let errorMessage = null;

  // 1. Check: Ist es ein Pflichtfeld und leer?
  if (field.required && (!value || value.trim() === "")) {
    errorMessage = "Dieses Feld ist ein Pflichtfeld.";
  }
  // 2. Check: Ist es ein Datum und in der Vergangenheit?
  else if (field.inputType === "date" && value) {
    const selectedDate = new Date(value);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Uhrzeit ignorieren, nur Datum vergleichen

    if (selectedDate < today) {
      errorMessage = "Das Datum darf nicht in der Vergangenheit liegen.";
    }
  }
  // 3. Check: Ist es eine E-Mail und falsch formatiert?
  else if (field.inputType === "email" && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      errorMessage = "Bitte eine gültige E-Mail-Adresse eingeben.";
    }
  }


  if(errorMessage!=null && errorMessage!==""){
    return errorMessage;
  }else{
    return null;
  }};

  export const handleCreateAppointment = async () => {
      // 1. Das Paket schnüren
      const payload = {
        ...formData,           // Alle Termin-Felder (Titel, Datum, etc.)
        tenantId: tenantId,    // Unternehmenskennzeichen (Subdomain)
        visitors: visitorsData // Das Array mit den Besuchern
      };

      try {
        // 2. Den Postboten abschicken
        const response = await fetch("http://localhost:8080/api/appointments/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload), // Das Objekt in Text umwandeln
        });

       if (!response.ok) throw new Error("Server-Fehler");
         return await response.json();
      } catch (error) {
        console.error("Fehler beim Senden:", error);
      }
  };