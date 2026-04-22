import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Calendar from "./pages/Calendar";
import Announcements from "./pages/Announcements";
import MyRegistrations from "./pages/MyRegistrations";
import Councils from "./pages/Councils";
import CreateEvent from "./pages/CreateEvent";
import NotFound from "./pages/NotFound";

// Council Pages
import CouncilEvents from "./pages/council/CouncilEvents";
import CouncilAddEvent from "./pages/council/CouncilAddEvent";
import CouncilParticipants from "./pages/council/CouncilParticipants";
import CouncilAnalytics from "./pages/council/CouncilAnalytics";
import CouncilAnnouncements from "./pages/council/CouncilAnnouncements";

// Faculty Pages
import FacultyAddNotice from "./pages/faculty/FacultyAddNotice";
import FacultyCalendar from "./pages/faculty/FacultyCalendar";
import FacultyStudents from "./pages/faculty/FacultyStudents";
import FacultySubjects from "./pages/faculty/FacultySubjects";
import FacultyReports from "./pages/faculty/FacultyReports";

// Admin Pages
import AdminUsers from "./pages/admin/AdminUsers";
import AdminCouncils from "./pages/admin/AdminCouncils";
import AdminApprovals from "./pages/admin/AdminApprovals";
import AdminSettings from "./pages/admin/AdminSettings";

import ProtectedRoute from "./components/ProtectedRoute";

import StudentDashboard from "./pages/dashboards/StudentDashboard";
import CouncilDashboard from "./pages/dashboards/CouncilDashboard";
import FacultyDashboard from "./pages/dashboards/FacultyDashboard";
import AdminDashboard from "./pages/dashboards/AdminDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Login },
      
      // -- STUDENT SCOPE --
      {
        path: "student",
        element: <ProtectedRoute allowedRoles={['Student']} />,
        children: [
          { path: "dashboard", Component: StudentDashboard },
          { path: "events", Component: Events },
          { path: "events/:id", Component: EventDetails },
          { path: "calendar", Component: Calendar },
          { path: "councils", Component: Councils },
          { path: "announcements", Component: Announcements },
          { path: "my-registrations", Component: MyRegistrations },
        ]
      },

      // -- COUNCIL SCOPE --
      {
        path: "council",
        element: <ProtectedRoute allowedRoles={['Council']} />,
        children: [
          { path: "dashboard", Component: CouncilDashboard },
          { path: "events", Component: CouncilEvents },
          { path: "add-event", Component: CouncilAddEvent },
          { path: "participants", Component: CouncilParticipants },
          { path: "analytics", Component: CouncilAnalytics },
          { path: "announcements", Component: CouncilAnnouncements },
        ]
      },

      // -- FACULTY SCOPE --
      {
        path: "faculty",
        element: <ProtectedRoute allowedRoles={['Faculty']} />,
        children: [
          { path: "dashboard", Component: FacultyDashboard },
          { path: "add-notice", Component: FacultyAddNotice },
          { path: "calendar", Component: FacultyCalendar },
          { path: "students", Component: FacultyStudents },
          { path: "subjects", Component: FacultySubjects },
          { path: "reports", Component: FacultyReports },
        ]
      },

      // -- ADMIN SCOPE --
      {
        path: "admin",
        element: <ProtectedRoute allowedRoles={['Admin']} />,
        children: [
          { path: "dashboard", Component: AdminDashboard },
          { path: "users", Component: AdminUsers },
          { path: "councils", Component: AdminCouncils },
          { path: "approvals", Component: AdminApprovals },
          { path: "settings", Component: AdminSettings },
        ]
      },

      { path: "*", Component: NotFound },
    ],
  },
]);
