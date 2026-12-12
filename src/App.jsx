
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Public Pages
import Home from './pages/Home';

// Authentication
import Login from './pages/auth/Login';

// Navbar
import Navbar from './components/common/Navbar';

// Patient Management
import PatientRegistration from './pages/patients/PatientRegistration';
import PatientList from './pages/patients/PatientList';
import PatientDetails from './pages/patients/PatientDetails';
import PatientEdit from './pages/patients/PatientEdit';

// Doctor Management
import DoctorList from './pages/doctors/DoctorList';
import DoctorRegistration from './pages/doctors/DoctorRegistration';
import DoctorDetails from './pages/doctors/DoctorDetails';
import DoctorEdit from './pages/doctors/DoctorEdit';

// Nurse Management
import NurseList from './pages/nurses/NurseList';
import NurseRegistration from './pages/nurses/NurseRegistration';
import NurseDetails from './pages/nurses/NurseDetails';
import NurseEdit from './pages/nurses/NurseEdit';

// Room Management
import RoomList from './pages/rooms/RoomList';
import RoomCreate from './pages/rooms/RoomCreate';
import RoomDetails from './pages/rooms/RoomDetails';
import RoomEdit from './pages/rooms/RoomEdit';

// Appointment Management
import AppointmentList from './pages/appointments/AppointmentList';
import AppointmentBooking from './pages/appointments/AppointmentBooking';
import AppointmentDetails from './pages/appointments/AppointmentDetails';
import AppointmentEdit from './pages/appointments/AppointmentEdit';

// Billing Management
import BillingList from './pages/billing/BillingList';
import BillingDetails from './pages/billing/BillingDetails';
import BillingEdit from './pages/billing/BillingEdit';
import BillingCreate from './pages/billing/BillingCreate';

// Analytics
import AnalyticsDashboard from './pages/analytics/AnalyticsDashboard';

// Medical Records
import MedicalRecordList from './pages/medicalrecords/MedicalRecordList';
import MedicalRecordDetails from './pages/medicalrecords/MedicalRecordDetails';
import MedicalRecordCreate from './pages/medicalrecords/MedicalRecordCreate';
import MedicalRecordEdit from './pages/medicalrecords/MedicalRecordEdit';

// Prescription Management
import PrescriptionList from './pages/prescription/PrescriptionList';
import PrescriptionCreate from './pages/prescription/PrescriptionCreate';
import PrescriptionDetails from './pages/prescription/PrescriptionDetails';
import PrescriptionEdit from './pages/prescription/PrescriptionEdit';

// Medicine Management
import MedicineList from './pages/pharmacy/MedicineList';
import MedicineRegistration from './pages/pharmacy/MedicineRegistration';
import MedicineDetails from './pages/pharmacy/MedicineDetails';
import MedicineEdit from './pages/pharmacy/MedicineEdit';

// Notification Management
import NotificationList from './pages/notifications/NotificationList';
import NotificationDetails from './pages/notifications/NotificationDetails';

// Audit Management
import AuditList from './pages/audit/AuditList';
import AuditDetails from './pages/audit/AuditDetails';

// Reports
import ReportDashboard from './pages/reports/ReportDashboard';

// Inventory Management
import InventoryList from './pages/inventory/InventoryList';
import InventoryCreate from './pages/inventory/InventoryCreate';
import InventoryDetails from './pages/inventory/InventoryDetails';
import InventoryEdit from './pages/inventory/InventoryEdit';

// Receptionist Management
import ReceptionistList from './pages/receptionist/ReceptionistList';
import ReceptionistCreate from './pages/receptionist/ReceptionistCreate';
import ReceptionistDetails from './pages/receptionist/ReceptionistDetails';
import ReceptionistEdit from './pages/receptionist/ReceptionistEdit';

function App() {
    const isLoggedIn = Boolean(
        localStorage.getItem('medcore_token')
    );

    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                {/* Public Homepage */}
                <Route path="/" element={<Home />} />

                {/* Authentication */}
                <Route path="/login" element={<Login />} />

                {/* Patient Management */}
                <Route
                    path="/patients"
                    element={isLoggedIn ? <PatientList /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/patients/register"
                    element={isLoggedIn ? <PatientRegistration /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/patients/:id/edit"
                    element={isLoggedIn ? <PatientEdit /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/patients/:id"
                    element={isLoggedIn ? <PatientDetails /> : <Navigate to="/login" replace />}
                />

                {/* Doctor Management */}
                <Route
                    path="/doctors"
                    element={isLoggedIn ? <DoctorList /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/doctors/register"
                    element={isLoggedIn ? <DoctorRegistration /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/doctors/:id/edit"
                    element={isLoggedIn ? <DoctorEdit /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/doctors/:id"
                    element={isLoggedIn ? <DoctorDetails /> : <Navigate to="/login" replace />}
                />

                {/* Nurse Management */}
                <Route
                    path="/nurses"
                    element={isLoggedIn ? <NurseList /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/nurses/register"
                    element={isLoggedIn ? <NurseRegistration /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/nurses/:id/edit"
                    element={isLoggedIn ? <NurseEdit /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/nurses/:id"
                    element={isLoggedIn ? <NurseDetails /> : <Navigate to="/login" replace />}
                />

                {/* Room Management */}
                <Route
                    path="/rooms"
                    element={isLoggedIn ? <RoomList /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/rooms/create"
                    element={isLoggedIn ? <RoomCreate /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/rooms/:id"
                    element={isLoggedIn ? <RoomDetails /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/rooms/:id/edit"
                    element={isLoggedIn ? <RoomEdit /> : <Navigate to="/login" replace />}
                />

                {/* Appointment Management */}
                <Route
                    path="/appointments"
                    element={isLoggedIn ? <AppointmentList /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/appointments/book"
                    element={isLoggedIn ? <AppointmentBooking /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/appointments/:id/edit"
                    element={isLoggedIn ? <AppointmentEdit /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/appointments/:id"
                    element={isLoggedIn ? <AppointmentDetails /> : <Navigate to="/login" replace />}
                />

                {/* Billing Management */}
                <Route
                    path="/billing"
                    element={isLoggedIn ? <BillingList /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/billing/create"
                    element={isLoggedIn ? <BillingCreate /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/billing/:id/edit"
                    element={isLoggedIn ? <BillingEdit /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/billing/:id"
                    element={isLoggedIn ? <BillingDetails /> : <Navigate to="/login" replace />}
                />

                {/* Analytics */}
                <Route
                    path="/analytics"
                    element={isLoggedIn ? <AnalyticsDashboard /> : <Navigate to="/login" replace />}
                />

                {/* Medical Records */}
                <Route
                    path="/medical-records"
                    element={isLoggedIn ? <MedicalRecordList /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/medical-records/create"
                    element={isLoggedIn ? <MedicalRecordCreate /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/medical-records/:id/edit"
                    element={isLoggedIn ? <MedicalRecordEdit /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/medical-records/:id"
                    element={isLoggedIn ? <MedicalRecordDetails /> : <Navigate to="/login" replace />}
                />

                {/* Prescription Management */}
                <Route
                    path="/prescriptions"
                    element={isLoggedIn ? <PrescriptionList /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/prescriptions/create"
                    element={isLoggedIn ? <PrescriptionCreate /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/prescriptions/:id/edit"
                    element={isLoggedIn ? <PrescriptionEdit /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/prescriptions/:id"
                    element={isLoggedIn ? <PrescriptionDetails /> : <Navigate to="/login" replace />}
                />

                {/* Medicine Management */}
                <Route
                    path="/medicines"
                    element={isLoggedIn ? <MedicineList /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/medicines/register"
                    element={isLoggedIn ? <MedicineRegistration /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/medicines/:id/edit"
                    element={isLoggedIn ? <MedicineEdit /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/medicines/:id"
                    element={isLoggedIn ? <MedicineDetails /> : <Navigate to="/login" replace />}
                />

                {/* Notifications */}
                <Route
                    path="/notifications"
                    element={isLoggedIn ? <NotificationList /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/notifications/:id"
                    element={isLoggedIn ? <NotificationDetails /> : <Navigate to="/login" replace />}
                />

                {/* Audit Management */}
                <Route
                    path="/audit"
                    element={isLoggedIn ? <AuditList /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/audit/:id"
                    element={isLoggedIn ? <AuditDetails /> : <Navigate to="/login" replace />}
                />

                {/* Reports */}
                <Route
                    path="/reports"
                    element={isLoggedIn ? <ReportDashboard /> : <Navigate to="/login" replace />}
                />

                {/* Receptionist Management */}
                <Route
                    path="/receptionists"
                    element={isLoggedIn ? <ReceptionistList /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/receptionists/create"
                    element={isLoggedIn ? <ReceptionistCreate /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/receptionists/:id/edit"
                    element={isLoggedIn ? <ReceptionistEdit /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/receptionists/:id"
                    element={isLoggedIn ? <ReceptionistDetails /> : <Navigate to="/login" replace />}
                />

                {/* Inventory Management */}
                <Route
                    path="/inventory"
                    element={isLoggedIn ? <InventoryList /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/inventory/create"
                    element={isLoggedIn ? <InventoryCreate /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/inventory/:id/edit"
                    element={isLoggedIn ? <InventoryEdit /> : <Navigate to="/login" replace />}
                />
                <Route
                    path="/inventory/:id"
                    element={isLoggedIn ? <InventoryDetails /> : <Navigate to="/login" replace />}
                />

                {/* Unknown URL */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
