import { Link } from "react-router";
import { useEffect, useState } from "react";
import api from "../../data/api";
import { Plus, BookOpen, Calendar, Users, FileText, Clock, TrendingUp, AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import { format, isAfter } from "date-fns";
import { useAuth } from "../../context/AuthContext";

export default function FacultyDashboard() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [annonRes, eventsRes, subjectsRes] = await Promise.all([
          api.get('/announcements'),
          api.get('/events'),
          api.get('/subjects')
        ]);
        
        // Filter those created by faculty
        const facultyAnnon = annonRes.data.filter((a: any) => a.author?.name === user?.name || a.author === user?.id);
        const academicEvs = eventsRes.data.filter((e: any) => e.type === 'Academic');
        
        setAnnouncements(facultyAnnon);
        setEvents(academicEvs);
        setSubjects(subjectsRes.data);
      } catch (error) {
        console.error("error fetching faculty dashboard:", error);
      }
    };
    if (user) fetchData();
  }, [user]);

  const upcomingDeadlines = events
    .filter(e => e.date && isAfter(new Date(e.date), new Date()))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);



  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden bg-gradient-to-br from-[#10B981] via-[#059669] to-[#10B981] rounded-2xl p-8 lg:p-10 text-white"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F59E0B]/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="text-white" size={24} />
              <span className="text-white/80 font-medium">Faculty Dashboard</span>
            </div>
            <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-3">
              {user?.name || 'Faculty Member'}
            </h1>
            <p className="text-white/80 text-lg mb-6">
              {user?.department || 'Faculty'} Department
            </p>

          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-white rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] rounded-lg">
                <BookOpen className="text-[#10B981]" size={24} />
              </div>
              <TrendingUp className="text-[#10B981]" size={16} />
            </div>
            <div className="font-heading text-3xl font-bold text-foreground mb-1">{subjects.length}</div>
            <p className="text-muted-foreground text-sm">Active Subjects</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-white rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#DBEAFE] to-[#BFDBFE] rounded-lg">
                <Users className="text-[#3B82F6]" size={24} />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold text-foreground mb-1">135</div>
            <p className="text-muted-foreground text-sm">Total Students</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="bg-white rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] rounded-lg">
                <FileText className="text-[#F59E0B]" size={24} />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold text-foreground mb-1">{announcements.length}</div>
            <p className="text-muted-foreground text-sm">Posted Notices</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} className="bg-white rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#FEF2F2] to-[#FEE2E2] rounded-lg">
                <AlertCircle className="text-[#B91C1C]" size={24} />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold text-foreground mb-1">{upcomingDeadlines.length}</div>
            <p className="text-muted-foreground text-sm">Upcoming Deadlines</p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-2xl font-bold">My Subjects</h2>
                <Link to="/faculty/subjects" className="text-[#10B981] hover:text-[#059669] font-medium text-sm">
                  View All →
                </Link>
              </div>

              <div className="grid gap-4">
                {subjects.map((subject, index) => (
                   <motion.div key={subject._id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }} className="bg-white rounded-xl p-6 border border-border/50 hover:border-[#10B981]/20 hover:shadow-lg transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-heading text-lg font-semibold mb-2">{subject.name}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users size={14} />
                            {subject.students || 0} students
                          </span>
                          <span className="flex items-center gap-1">
                            <FileText size={14} />
                            {subject.assignments || 0} assignments
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                       <button
                         onClick={() => setExpandedSubject(expandedSubject === subject._id ? null : subject._id)}
                         className="flex-1 text-center px-4 py-2 bg-muted/50 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                       >
                         {expandedSubject === subject._id ? 'Hide Details' : 'View Details'}
                       </button>
                      <Link to={`/faculty/add-notice?subject=${subject._id}`} className="flex-1 text-center px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
                        Add Notice
                      </Link>
                    </div>

                    {expandedSubject === subject._id && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 pt-4 border-t border-border/50">
                        <div className="mb-3">
                          <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Assigned Classes</h4>
                          <div className="flex gap-2 flex-wrap">
                            {subject.classes?.map((c: any) => (
                              <span key={c._id || c} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md border border-blue-100">{c.name || c}</span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Recent Subject Notices</h4>
                          {announcements.slice(0, 2).map((notice) => (
                            <div key={notice._id} className="py-2 border-b border-border/50 last:border-0 last:pb-0">
                               <p className="text-sm font-medium line-clamp-1">{notice.title}</p>
                               <span className="text-xs text-muted-foreground">{notice.date ? format(new Date(notice.date), 'MMM dd, yyyy') : 'Recently Added'}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-2xl font-bold">Recent Notices</h2>
              </div>

              <div className="bg-white rounded-xl p-6 border border-border/50">
                <div className="space-y-4">
                  {announcements.slice(0, 3).map((notice) => (
                    <div key={notice._id} className="pb-4 border-b border-border/50 last:border-0 last:pb-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="font-heading font-semibold flex-1">{notice.title}</h4>
                        <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                          notice.priority === 'high' ? 'bg-red-100 text-red-700' :
                          notice.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {notice.type}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{notice.content}</p>
                      <p className="text-xs text-muted-foreground">{notice.date ? format(new Date(notice.date), 'MMM dd, yyyy') : 'TBA'}</p>
                    </div>
                  ))}
                  {announcements.length === 0 && (
                     <p className="text-sm text-muted-foreground">You haven't posted any notices yet.</p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }} className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-border/50">
              <h3 className="font-heading font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-2">

                <Link to="/faculty/calendar" className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <Calendar size={20} />
                  <span className="font-medium">Academic Calendar</span>
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-border/50">
              <h3 className="font-heading font-semibold mb-4">Upcoming Deadlines</h3>
              <div className="space-y-3">
                {upcomingDeadlines.map((deadline) => (
                  <div key={deadline._id} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#B91C1C' }} />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground line-clamp-2">{deadline.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{deadline.date ? format(new Date(deadline.date), 'MMM dd, yyyy') : 'TBA'}</p>
                    </div>
                  </div>
                ))}
                {upcomingDeadlines.length === 0 && (
                   <p className="text-sm text-muted-foreground">No upcoming deadlines.</p>
                )}
              </div>
              <Link to="/faculty/calendar" className="mt-4 block text-center text-sm text-[#10B981] hover:text-[#059669] font-medium">
                View Full Calendar →
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
