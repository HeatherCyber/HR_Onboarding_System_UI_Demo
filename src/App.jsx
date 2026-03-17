import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import EmployeeNavBar from './components/EmployeeNavBar';
import HRNavBar from './components/HRNavBar';
import Login from './pages/Login';
import Registration from './pages/Registration';
import Onboarding from './pages/Onboarding';
import Home from './pages/Home';
import PersonalInformation from './pages/PersonalInformation';
import VisaStatus from './pages/VisaStatus';
import Housing from './pages/Housing';
import HRHome from './pages/hr/HRHome';
import EmployeeProfiles from './pages/hr/EmployeeProfiles';
import VisaStatusManagement from './pages/hr/VisaStatusManagement';
import HiringManagement from './pages/hr/HiringManagement';
import HouseManagement from './pages/hr/HouseManagement';
import './App.css';

function EmployeeLayout({ children }) {
  return (
    <div className="layout">
      <EmployeeNavBar />
      <main>{children}</main>
    </div>
  );
}

function HRLayout({ children }) {
  return (
    <div className="layout">
      <HRNavBar />
      <main>{children}</main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/onboarding" element={<Onboarding />} />

        {/* Employee routes */}
        <Route
          path="/"
          element={
            <EmployeeLayout>
              <Home />
            </EmployeeLayout>
          }
        />
        <Route
          path="/personal-info"
          element={
            <EmployeeLayout>
              <PersonalInformation />
            </EmployeeLayout>
          }
        />
        <Route
          path="/visa-status"
          element={
            <EmployeeLayout>
              <VisaStatus />
            </EmployeeLayout>
          }
        />
        <Route
          path="/housing"
          element={
            <EmployeeLayout>
              <Housing />
            </EmployeeLayout>
          }
        />

        {/* HR routes */}
        <Route
          path="/hr"
          element={
            <HRLayout>
              <HRHome />
            </HRLayout>
          }
        />
        <Route
          path="/hr/employees"
          element={
            <HRLayout>
              <EmployeeProfiles />
            </HRLayout>
          }
        />
        <Route
          path="/hr/visa"
          element={
            <HRLayout>
              <VisaStatusManagement />
            </HRLayout>
          }
        />
        <Route
          path="/hr/hiring"
          element={
            <HRLayout>
              <HiringManagement />
            </HRLayout>
          }
        />
        <Route
          path="/hr/houses"
          element={
            <HRLayout>
              <HouseManagement />
            </HRLayout>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
