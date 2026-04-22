import { Link } from "react-router";
import { useEffect, useState } from "react";
import api from "../../data/api";
import { Calendar, Trophy, Megaphone, Clock, TrendingUp, ArrowRight, Flame } from "lucide-react";
import { motion } from "motion/react";
import { format, isToday } from "date-fns";
import { useAuth } from "../../context/AuthContext";

export default function StudentDashboard() {
  const { user } = useAuth();
  
  const [events, setEvents] = useState<any[]>([]);
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [evs, regs, ann] = await Promise.all([
          api.get('/events'),
          api.get('/registrations/myregistrations'),
          api.get('/announcements')
        ]);
        setEvents(evs.data || []);
        setRegistrations(regs.data || []);
        setAnnouncements(ann.data || []);
      } catch (error) {
        console.error("Dashboard data fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const approvedEvents = events.filter(e => e.status !== 'rejected');
  const upcomingEvents = approvedEvents.slice(0, 3);
  
  const todayEvents = events.filter(e => {
    if (!e.date) return false;
    return isToday(new Date(e.date));
  }).slice(0, 2);

  const highPriorityAnnouncements = announcements.filter(a => a.type === 'Urgent').slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden bg-gradient-to-br from-[#B91C1C] via-[#991B1B] to-[#DC2626] rounded-2xl p-8 lg:p-10 text-white"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F59E0B]/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="text-[#F59E0B]" size={24} />
              <span className="text-white/80 font-medium">Welcome back</span>
            </div>
            <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-3">
              {user?.name || "Student"}
            </h1>
            <p className="text-white/80 text-lg">
              {user?.department || "Department"} • {user?.year || "Year"}
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <Link to="/student/events" className="block group">
              <div className="bg-white rounded-xl p-6 border border-border/50 hover:border-[#B91C1C]/30 hover:shadow-lg hover:shadow-[#B91C1C]/5 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-[#FEF2F2] to-[#FFFBEB] rounded-lg">
                    <Trophy className="text-[#B91C1C]" size={24} />
                  </div>
                  <TrendingUp className="text-[#10B981]" size={16} />
                </div>
                <div className="font-heading text-3xl font-bold text-foreground mb-1">{approvedEvents.length}</div>
                <p className="text-muted-foreground text-sm">Upcoming Events</p>
              </div>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <Link to="/student/my-registrations" className="block group">
              <div className="bg-white rounded-xl p-6 border border-border/50 hover:border-[#F59E0B]/30 hover:shadow-lg hover:shadow-[#F59E0B]/5 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-[#FFFBEB] to-[#FEF2F2] rounded-lg">
                    <Calendar className="text-[#F59E0B]" size={24} />
                  </div>
                </div>
                <div className="font-heading text-3xl font-bold text-foreground mb-1">{registrations.length}</div>
                <p className="text-muted-foreground text-sm">Registered Events</p>
              </div>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
            <Link to="/student/announcements" className="block group">
              <div className="bg-white rounded-xl p-6 border border-border/50 hover:border-[#DC2626]/30 hover:shadow-lg hover:shadow-[#DC2626]/5 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-[#FEF2F2] to-white rounded-lg">
                    <Megaphone className="text-[#DC2626]" size={24} />
                  </div>
                </div>
                <div className="font-heading text-3xl font-bold text-foreground mb-1">{announcements.length}</div>
                <p className="text-muted-foreground text-sm">Total Announcements</p>
              </div>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
            <div className="bg-white rounded-xl p-6 border border-border/50">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-[#FFFBEB] to-[#FEF2F2] rounded-lg">
                  <Clock className="text-[#F59E0B]" size={24} />
                </div>
              </div>
              <div className="font-heading text-3xl font-bold text-foreground mb-1">{todayEvents.length}</div>
              <p className="text-muted-foreground text-sm">Events Today</p>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-2xl font-bold">Upcoming Events</h2>
              <Link to="/student/events" className="text-[#B91C1C] hover:text-[#991B1B] font-medium text-sm flex items-center gap-1 group">
                View All
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                >
                  <Link to={`/student/events/${event._id}`} className="block group">
                    <div className="bg-white rounded-xl overflow-hidden border border-border/50 hover:border-[#B91C1C]/20 hover:shadow-lg transition-all">
                      <div className="flex gap-4">
                        <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden">
                          <img
                            src={event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop'}
                            alt={event.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        </div>
                        <div className="flex-1 py-4 pr-4 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="font-heading font-semibold text-foreground group-hover:text-[#B91C1C] transition-colors line-clamp-1">
                              {event.title}
                            </h3>
                            <span className="px-2 py-1 bg-[#FEF2F2] text-[#B91C1C] text-xs rounded-md whitespace-nowrap flex-shrink-0">
                              {event.type}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2 line-clamp-1">{event.description?.substring(0,60)}...</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>📅 {event.date ? format(new Date(event.date), 'MMM dd, yyyy') : 'TBA'}</span>
                            <span>👥 {event.organizer?.name || 'VESIT'}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
              {upcomingEvents.length === 0 && !loading && (
                <p className="text-muted-foreground text-sm">No upcoming events right now.</p>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl p-6 border border-border/50">
              <h3 className="font-heading font-semibold mb-4">Today's Schedule</h3>
              {todayEvents.length > 0 ? (
                <div className="space-y-3">
                  {todayEvents.map((event) => (
                    <div key={event._id} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0 bg-[#B91C1C]" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-foreground line-clamp-2">{event.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">{event.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No events scheduled for today</p>
              )}
              <Link
                to="/student/calendar"
                className="mt-4 block text-center text-sm text-[#B91C1C] hover:text-[#991B1B] font-medium"
              >
                View Full Calendar →
              </Link>
            </div>

            <div className="bg-white rounded-xl p-6 border border-border/50">
              <h3 className="font-heading font-semibold mb-4">Important Announcements</h3>
              <div className="space-y-3">
                {highPriorityAnnouncements.map((announcement) => (
                  <div key={announcement._id} className="pb-3 border-b border-border/50 last:border-0 last:pb-0">
                    <div className="flex items-start gap-2 mb-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#DC2626] mt-2 flex-shrink-0" />
                      <h4 className="text-sm font-medium text-foreground line-clamp-2 flex-1">{announcement.title}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground ml-3.5">{format(new Date(announcement.date), 'MMM dd')}</p>
                  </div>
                ))}
                {highPriorityAnnouncements.length === 0 && !loading && (
                   <p className="text-sm text-muted-foreground">No urgent announcements right now.</p>
                )}
              </div>
              <Link
                to="/student/announcements"
                className="mt-4 block text-center text-sm text-[#B91C1C] hover:text-[#991B1B] font-medium"
              >
                View All →
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
