import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Provider } from "./context/AppContext.jsx";

// Public pages
import { Landing } from "./pages/public/Landing.jsx";
import { Login } from "./pages/public/Login.jsx";
import { Register } from "./pages/public/Register.jsx";

// Senior section
import { SeniorHome } from "./pages/senior/SeniorDashboard.jsx";
import { Healthcare } from "./pages/senior/HealthCare.jsx";
import { Nursing } from "./pages/senior/Nursing.jsx";
import { Doctors } from "./pages/senior/FindDoctor.jsx";
import { Appointments } from "./pages/senior/MyAppointments.jsx";
import { Profile } from "./pages/senior/SeniorProfile.jsx";
import { Help } from "./pages/senior/Help.jsx";

// Family section
import { FamilyDashboard } from "./pages/family/FamilyDashboard.jsx";
import { FamilyHealthCare } from "./pages/family/FamilyHealthCare.jsx";
import { FamilyNursing } from "./pages/family/FamilyNursing.jsx";
import { FamilyAppointments } from "./pages/family/FamilyAppointments.jsx";
import { FamilyNotifications } from "./pages/family/FamilyNotifications.jsx";
import { FamilyProfile } from "./pages/family/FamilyProfile.jsx";

// Doctor section
import { DoctorDashboard } from "./pages/doctor/DoctorDashboard.jsx";
import { DoctorAppointments } from "./pages/doctor/DoctorAppointments.jsx";
import { DoctorProfile } from "./pages/doctor/DoctorProfile.jsx";
import { DoctorNotifications } from "./pages/doctor/DoctorNotifications.jsx";

// Admin section (pages coming next, route ready)
import { AdminDashboard } from "./pages/admin/AdminDashboard.jsx";

export default function App() {
  return (
    <Provider>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Senior */}
        <Route path="/senior" element={<SeniorHome />} />
        <Route path="/healthcare" element={<Healthcare />} />
        <Route path="/nursing" element={<Nursing />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/help" element={<Help />} />

        {/* Family */}
        <Route path="/family" element={<FamilyDashboard />} />
        <Route path="/family/healthcare" element={<FamilyHealthCare />} />
        <Route path="/family/nursing" element={<FamilyNursing />} />
        <Route path="/family/appointments" element={<FamilyAppointments />} />
        <Route path="/family/notifications" element={<FamilyNotifications />} />
        <Route path="/family/profile" element={<FamilyProfile />} />

        {/* Doctor (Help redirects to the existing /help page) */}
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/doctor/appointments" element={<DoctorAppointments />} />
        <Route path="/doctor/profile" element={<DoctorProfile />} />
        <Route path="/doctor/notifications" element={<DoctorNotifications />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Provider>
  );
}
