/*
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
*/
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import VisitorAppointmentAdmin from "./pages/admin/VisitorAppointmentAdmin";
import AppointmentNew from "@/pages/AppointmentNew.jsx";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/admin/visitorappointment" element={<VisitorAppointmentAdmin />} />
                {/* Weitere Pfade hier */}
                <Route path="/appointmentnew" element={<AppointmentNew />} />

            </Routes>
        </Router>
    );
}

/*
function App() {
    const [visitors, setVisitors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Funktion zum Abrufen der Daten
        fetch("http://localhost:8080/api/visitors/today")
            .then((response) => response.json())
            .then((data) => {
                setVisitors(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Fehler beim Laden:", error);
                setLoading(false);
            });
    }, []);

    return (
        <div className="p-8 max-w-2xl mx-auto space-y-6">
            <h1 className="text-4xl font-extrabold tracking-tight">Empfangspanel</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Besucher am heutigen Tag</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <p>Lade Besucher...</p>
                    ) : (
                        <ul className="space-y-4">
                            {visitors.map((v, index) => (
                                <li key={index} className="p-4 border rounded-lg flex justify-between items-center shadow-sm">
                                    <div>
                                        <p className="font-bold text-lg">{v.name}</p>
                                        <p className="text-sm text-muted-foreground">{v.company}</p>
                                    </div>
                                    <Button variant="outline">Einchecken</Button>
                                </li>
                            ))}
                        </ul>
                    )}
                </CardContent>
            </Card>

            <Button className="w-full">Neuen Spontanbesucher erfassen</Button>
        </div>
    );
}
*/
export default App;