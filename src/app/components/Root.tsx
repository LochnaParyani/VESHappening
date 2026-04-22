import { Outlet, useLocation, Link, useNavigate } from "react-router";
import { useState } from "react";
import {
  LayoutDashboard, Calendar, Users, Megaphone, Trophy, BookOpen,
  Search, ChevronDown, LogOut, Menu, X, Plus, BarChart3, Shield,
  FileText, UserCheck
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Root() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isLoginPage = location.pathname === '/';
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  if (isLoginPage) {
    return <Outlet />;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Role-based navigation
  const getNavigationForRole = () => {
    switch (user?.role) {
      case 'Student':
        return [
          { name: 'Dashboard', href: '/student/dashboard', icon: LayoutDashboard },
          { name: 'Calendar', href: '/student/calendar', icon: Calendar },
          { name: 'Events', href: '/student/events', icon: Trophy },
          { name: 'Councils', href: '/student/councils', icon: Users },
          { name: 'Announcements', href: '/student/announcements', icon: Megaphone },
          { name: 'My Registrations', href: '/student/my-registrations', icon: BookOpen },
        ];

      case 'Council':
        return [
          { name: 'Dashboard', href: '/council/dashboard', icon: LayoutDashboard },
          { name: 'My Events', href: '/council/events', icon: Trophy },
          { name: 'Add Event', href: '/council/add-event', icon: Plus },
          { name: 'Participants', href: '/council/participants', icon: UserCheck },
          { name: 'Analytics', href: '/council/analytics', icon: BarChart3 },
          { name: 'Announcements', href: '/council/announcements', icon: Megaphone },
        ];

      case 'Faculty':
        return [
          { name: 'Dashboard', href: '/faculty/dashboard', icon: LayoutDashboard },
          { name: 'Subjects', href: '/faculty/subjects', icon: BookOpen },
          { name: 'Add Notice', href: '/faculty/add-notice', icon: Plus },
        ];

      case 'Admin':
        return [
          { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
          { name: 'Users', href: '/admin/users', icon: Users },
          { name: 'Councils', href: '/admin/councils', icon: Users },
          { name: 'Approvals', href: '/admin/approvals', icon: Shield },
        ];

      default:
        return [];
    }
  };

  const navigation = getNavigationForRole();

  const getRoleColor = () => {
    switch (user?.role) {
      case 'Student': return '#B91C1C';
      case 'Council': return '#F59E0B';
      case 'Faculty': return '#10B981';
      case 'Admin': return '#3B82F6';
      default: return '#B91C1C';
    }
  };

  const getRoleBgColor = () => {
    switch (user?.role) {
      case 'Student': return 'from-[#B91C1C] to-[#991B1B]';
      case 'Council': return 'from-[#F59E0B] to-[#D97706]';
      case 'Faculty': return 'from-[#10B981] to-[#059669]';
      case 'Admin': return 'from-[#3B82F6] to-[#2563EB]';
      default: return 'from-[#B91C1C] to-[#991B1B]';
    }
  };

  const roleColor = getRoleColor();
  const roleBgGradient = getRoleBgColor();

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-muted transition-colors"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <Link to={`/${user?.role?.toLowerCase() || 'student'}/dashboard`} className="flex items-center gap-3">
              <div className={`flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${roleBgGradient}`}>
                <span className="font-heading text-white text-lg font-bold">V</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-heading text-lg font-bold text-foreground leading-none">VESHappening</h1>
                <p className="text-xs text-muted-foreground capitalize">{user?.role || 'Portal'}</p>
              </div>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <input
                type="text"
                placeholder="Search events, councils..."
                className="w-full pl-10 pr-4 py-2 bg-muted/50 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
              >
                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${roleBgGradient} flex items-center justify-center`}>
                  <span className="text-white text-sm font-semibold">
                    {user?.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </span>
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium">{user?.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
                </div>
                <ChevronDown size={16} className="text-muted-foreground" />
              </button>

              {profileOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-border/50 py-2 z-50">
                    <div className="px-4 py-3 border-b border-border/50">
                      <p className="text-sm font-medium">{user?.name}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                      {user?.department && <p className="text-xs text-muted-foreground mt-1">{user.department}</p>}
                    </div>
                    <div className="px-2 py-2">

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-red-50 text-destructive transition-colors text-left"
                      >
                        <LogOut size={16} />
                        Logout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`
          fixed lg:sticky top-16 left-0 z-30 h-[calc(100vh-4rem)]
          w-64 bg-white border-r border-border/50
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <nav className="px-3 py-4 space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all
                    ${isActive
                      ? 'text-white shadow-md'
                      : 'text-foreground hover:bg-muted'
                    }
                  `}
                  style={isActive ? { background: `linear-gradient(to right, ${roleColor}, ${roleColor}dd)` } : {}}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/20 z-20 lg:hidden backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
