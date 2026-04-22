import { useAuth } from "../context/AuthContext";
import StudentDashboard from "./dashboards/StudentDashboard";
import CouncilDashboard from "./dashboards/CouncilDashboard";
import FacultyDashboard from "./dashboards/FacultyDashboard";
import AdminDashboard from "./dashboards/AdminDashboard";

export default function Dashboard() {
  const { user } = useAuth();

  switch (user?.role) {
    case 'student':
      return <StudentDashboard />;
    case 'council':
      return <CouncilDashboard />;
    case 'faculty':
      return <FacultyDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <StudentDashboard />;
  }
}
