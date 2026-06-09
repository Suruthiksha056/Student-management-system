import { Routes, Route } from 'react-router-dom';

// Pages
import Landing from './components/LandingPage';
import RoleSelection from './components/RoleSelection';
import Login from './components/Login';
import Register from './components/Register';
import AdminLogin from './components/AdminLogin';

// Student Dashboard
import StaffList from './components/StudentDashboard/StaffList';
import RaiseTicket from './components/StudentDashboard/RaiseTicket';
import ViewTickets from './components/StudentDashboard/ViewTickets';
import CalendarView from './components/StudentDashboard/CalendarView';
import DocumentRequest from './components/StudentDashboard/DocumentRequest';
import HackathonSubmit from './components/StudentDashboard/HackathonSubmit';
import ArrearStatus from './components/StudentDashboard/ArrearStatus';
import InternshipTracker from './components/StudentDashboard/InternshipTracker';
import StudentProfile from './components/StudentDashboard/StudentProfile';
import ChatWithAdmin from './components/StudentDashboard/ChatWithAdmin';
import HelpDesk from './components/StudentDashboard/HelpDesk';

// Admin Dashboard
import AllTickets from './components/AdminDashboard/AllTickets';
import Analytics from './components/AdminDashboard/Analytics';
import HackathonReviews from './components/AdminDashboard/HackathonReviews';
import DocumentApproval from './components/AdminDashboard/DocumentApproval';
import InternshipDetails from './components/AdminDashboard/InternshipDetails';
import ChatWithStudent from './components/AdminDashboard/ChatWithStudent';
import StudentProfiles from './components/AdminDashboard/StudentProfiles';


function App() {
  return (
    <Routes>
      {/* Landing and Role Selection */}
      <Route path="/" element={<Landing />} />
      <Route path="/role" element={<RoleSelection />} />
      <Route path="/student/login" element={<Login />} />
      <Route path="/student/register" element={<Register />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Student Dashboard Routes */}
      <Route path="/student/dashboard/staffs" element={<StaffList />} />
      <Route path="/student/dashboard/raise-ticket" element={<RaiseTicket />} />
      <Route path="/student/dashboard/view-tickets" element={<ViewTickets />} />
      <Route path="/student/dashboard/calendar" element={<CalendarView />} />
      <Route path="/student/dashboard/documents" element={<DocumentRequest />} />
      <Route path="/student/dashboard/hackathon" element={<HackathonSubmit />} />
      <Route path="/student/dashboard/arrear" element={<ArrearStatus />} />
      <Route path="/student/dashboard/internship" element={<InternshipTracker />} />
      <Route path="/student/dashboard/profile" element={<StudentProfile />} />
      <Route path="/student/dashboard/chat" element={<ChatWithAdmin />} />
      <Route path="/student/dashboard/helpdesk" element={<HelpDesk />} />

      {/* Admin Dashboard Routes */}
      <Route path="/admin/dashboard/tickets" element={<AllTickets />} />
      <Route path="/admin/dashboard/analytics" element={<Analytics />} />
      <Route path="/admin/dashboard/hackathons" element={<HackathonReviews />} />
      <Route path="/admin/dashboard/docrequests" element={<DocumentApproval />} />
      <Route path="/admin/dashboard/interns" element={<InternshipDetails />} />
      <Route path="/admin/dashboard/chat" element={<ChatWithStudent />} />
      <Route path="/admin/dashboard/students" element={<StudentProfiles />} />

    </Routes>
  );
}

export default App;
