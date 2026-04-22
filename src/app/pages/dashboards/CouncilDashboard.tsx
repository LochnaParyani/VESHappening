import { Link } from "react-router";
import { useEffect, useState } from "react";
import api from "../../data/api";
import { Plus, Users, TrendingUp, Calendar, BarChart3, Trophy, Clock, CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import { format } from "date-fns";
import { useAuth } from "../../context/AuthContext";

export default function CouncilDashboard() {
  const { user } = useAuth();
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await api.get('/events');
        // Filter events created by this council user (we'll check organizer matches user's name for now)
        const myEvents = data.filter((e: any) => e.organizer?.name === user?.name || e.author === user?.id);
        setEvents(myEvents);
      } catch (error) {
        console.error("Error fetching council events:", error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchEvents();
  }, [user]);

  const pendingEvents = events.filter(e => e.status === 'pending');
  const approvedEvents = events.filter(e => e.status !== 'rejected' && e.status !== 'pending'); // Or e.status === 'approved' if strict
  const totalRegistrations = events.reduce((sum, e) => sum + (e.registeredCount || 0), 0);

  const recentEvents = events.slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden bg-gradient-to-br from-[#F59E0B] via-[#D97706] to-[#F59E0B] rounded-2xl p-8 lg:p-10 text-white"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#B91C1C]/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Trophy className="text-white" size={24} />
              <span className="text-white/80 font-medium">Council Dashboard</span>
            </div>
            <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-3">
              {user?.name || 'Council'}
            </h1>
            <p className="text-white/80 text-lg mb-6">
              Manage your upcoming events and participants
            </p>
            <Link
              to="/council/add-event"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#F59E0B] rounded-lg font-medium hover:shadow-lg transition-all"
            >
              <Plus size={20} />
              Create New Event
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-white rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] rounded-lg">
                <Trophy className="text-[#F59E0B]" size={24} />
              </div>
              <TrendingUp className="text-[#10B981]" size={16} />
            </div>
            <div className="font-heading text-3xl font-bold text-foreground mb-1">{events.length}</div>
            <p className="text-muted-foreground text-sm">Total Events</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-white rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#FEF2F2] to-[#FEE2E2] rounded-lg">
                <Users className="text-[#B91C1C]" size={24} />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold text-foreground mb-1">{totalRegistrations}</div>
            <p className="text-muted-foreground text-sm">Total Registrations</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="bg-white rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#DBEAFE] to-[#BFDBFE] rounded-lg">
                <CheckCircle className="text-[#3B82F6]" size={24} />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold text-foreground mb-1">{approvedEvents.length}</div>
            <p className="text-muted-foreground text-sm">Active Events</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} className="bg-white rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A] rounded-lg">
                <Clock className="text-[#F59E0B]" size={24} />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold text-foreground mb-1">{pendingEvents.length}</div>
            <p className="text-muted-foreground text-sm">Pending Approval</p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-2xl font-bold">My Events</h2>
              <Link to="/council/events" className="text-[#F59E0B] hover:text-[#D97706] font-medium text-sm">
                View All →
              </Link>
            </div>

            <div className="space-y-4">
              {recentEvents.map((event, index) => (
                <motion.div key={event._id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }} className="bg-white rounded-xl p-6 border border-border/50 hover:border-[#F59E0B]/20 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-heading text-lg font-semibold">{event.title}</h3>
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-md">
                          {event.status || 'Active'}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{event.description?.substring(0,60)}...</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {event.date ? format(new Date(event.date), 'MMM dd, yyyy') : 'TBA'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users size={14} />
                          {event.registeredCount || 0}/{event.maxParticipants || 100} registered
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/events/${event._id}`} className="flex-1 text-center px-4 py-2 bg-muted/50 rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                      View Details
                    </Link>
                    <Link to={`/council/participants`} className="flex-1 text-center px-4 py-2 bg-[#F59E0B] text-white rounded-lg text-sm font-medium hover:bg-[#D97706] transition-colors">
                      Participants
                    </Link>
                  </div>
                </motion.div>
              ))}
              {recentEvents.length === 0 && !loading && (
                 <p className="text-muted-foreground text-sm">You haven't added any events yet.</p>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }} className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-border/50">
              <h3 className="font-heading font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Link to="/council/add-event" className="flex items-center gap-3 p-3 bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white rounded-lg hover:shadow-lg transition-all">
                  <Plus size={20} />
                  <span className="font-medium">Create Event</span>
                </Link>
                <Link to="/council/participants" className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <Users size={20} />
                  <span className="font-medium">View Participants</span>
                </Link>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#FFFBEB] to-white rounded-xl p-6 border border-[#F59E0B]/20">
              <h3 className="font-heading font-semibold mb-4">Council Info</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Category</span>
                  <span className="font-semibold text-foreground capitalize">Event Council</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Active Events</span>
                  <span className="font-semibold text-[#10B981]">{approvedEvents.length}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
