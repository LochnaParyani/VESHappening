import { Link } from "react-router";
import { useEffect, useState } from "react";
import api from "../../data/api";
import { Shield, Users, Trophy, FileText, CheckCircle, Clock, AlertTriangle, TrendingUp, BarChart3 } from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../../context/AuthContext";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [events, setEvents] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [evs, ann, usrs] = await Promise.all([
          api.get('/events'),
          api.get('/announcements'),
          api.get('/users')
        ]);
        setEvents(evs.data || []);
        setAnnouncements(ann.data || []);
        setUsers(usrs.data || []);
      } catch (error) {
        console.error("error fetching admin dashboard:", error);
      }
    };
    fetchData();
  }, []);

  const pendingEvents = events.filter(e => e.status === 'pending');
  const pendingApprovals = pendingEvents.length;
  const totalStudents = users.filter(u => u.role === 'Student').length;
  const totalFaculty = users.filter(u => u.role === 'Faculty').length;
  const totalCouncils = users.filter(u => u.role === 'Council').length;
  const activeEvents = events.filter(e => e.status !== 'rejected').length;

  const recentPendingEvents = pendingEvents.slice(0, 3);
  
  const platformStats = [
    { label: 'Event Success Rate', value: 94, color: '#10B981' },
    { label: 'User Engagement', value: 87, color: '#3B82F6' },
    { label: 'Platform Uptime', value: 99.9, color: '#10B981' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden bg-gradient-to-br from-[#3B82F6] via-[#2563EB] to-[#3B82F6] rounded-2xl p-8 lg:p-10 text-white"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F59E0B]/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="text-white" size={24} />
              <span className="text-white/80 font-medium">Admin Dashboard</span>
            </div>
            <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-3">
              Platform Overview
            </h1>
            <p className="text-white/80 text-lg mb-6">
              Manage VESHappening platform, users, and approvals
            </p>
            {pendingApprovals > 0 && (
              <Link
                to="/admin/approvals"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#3B82F6] rounded-lg font-medium hover:shadow-lg transition-all"
              >
                <AlertTriangle size={20} />
                {pendingApprovals} Pending Approvals
              </Link>
            )}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-white rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#DBEAFE] to-[#BFDBFE] rounded-lg">
                <Users className="text-[#3B82F6]" size={24} />
              </div>
              <TrendingUp className="text-[#10B981]" size={16} />
            </div>
            <div className="font-heading text-3xl font-bold text-foreground mb-1">{totalStudents.toLocaleString()}</div>
            <p className="text-muted-foreground text-sm">Total Students</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-white rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] rounded-lg">
                <FileText className="text-[#10B981]" size={24} />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold text-foreground mb-1">{totalFaculty}</div>
            <p className="text-muted-foreground text-sm">Faculty Members</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="bg-white rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] rounded-lg">
                <Trophy className="text-[#F59E0B]" size={24} />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold text-foreground mb-1">{totalCouncils}</div>
            <p className="text-muted-foreground text-sm">Active Councils</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} className="bg-white rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#FFFBEB] to-[#FED7AA] rounded-lg">
                <Clock className="text-[#F59E0B]" size={24} />
              </div>
              {pendingApprovals > 0 && <AlertTriangle className="text-[#F59E0B]" size={16} />}
            </div>
            <div className="font-heading text-3xl font-bold text-foreground mb-1">{pendingApprovals}</div>
            <p className="text-muted-foreground text-sm">Pending Approvals</p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-2xl font-bold">Pending Approvals</h2>
                <Link to="/admin/approvals" className="text-[#3B82F6] hover:text-[#2563EB] font-medium text-sm">
                  View All →
                </Link>
              </div>

              {recentPendingEvents.length > 0 ? (
                <div className="space-y-4">
                  {recentPendingEvents.map((event, index) => (
                    <motion.div key={event._id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }} className="bg-white rounded-xl p-6 border border-border/50 hover:border-[#3B82F6]/20 hover:shadow-lg transition-all">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-heading text-lg font-semibold">{event.title}</h3>
                            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-md">
                              Pending Review
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            Submitted by: <span className="font-medium">{event.organizer?.name || 'Council'}</span>
                          </p>
                          <p className="text-sm text-muted-foreground">{event.description?.substring(0, 100)}...</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Link to="/admin/approvals" className="flex-1 text-center px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
                          Review in Approvals
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-xl p-12 border border-border/50 text-center">
                  <CheckCircle className="mx-auto text-[#10B981] mb-3" size={48} />
                  <h3 className="font-heading text-lg font-semibold mb-1">All Caught Up!</h3>
                  <p className="text-sm text-muted-foreground">No pending approvals at the moment</p>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-2xl font-bold">System Status</h2>
              </div>
              <div className="bg-white rounded-xl p-6 border border-border/50">
                 <p className="text-sm text-muted-foreground">All systems operational.</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }} className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-border/50">
              <h3 className="font-heading font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Link to="/admin/approvals" className="flex items-center gap-3 p-3 bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-white rounded-lg hover:shadow-lg transition-all">
                  <Shield size={20} />
                  <span className="font-medium">Review Approvals</span>
                </Link>
                <Link to="/admin/users" className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <Users size={20} />
                  <span className="font-medium">Manage Users</span>
                </Link>
              </div>
            </div>



            <div className="bg-gradient-to-br from-[#EFF6FF] to-white rounded-xl p-6 border border-[#3B82F6]/20">
              <h3 className="font-heading font-semibold mb-4">This Month</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">New Events</span>
                  <span className="font-semibold text-[#3B82F6]">{activeEvents}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">New Users</span>
                  <span className="font-semibold text-[#10B981]">{totalStudents}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
