import { Link } from "react-router";
import { useEffect, useState } from "react";
import api from "../../data/api";
import { BookOpen, Users, FileText, TrendingUp, Search } from "lucide-react";
import { motion } from "motion/react";
import { format } from "date-fns";
import { useAuth } from "../../context/AuthContext";

export default function FacultySubjects() {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [subjectsRes, annonRes] = await Promise.all([
          api.get('/subjects'),
          api.get('/announcements')
        ]);
        setSubjects(subjectsRes.data);
        setAnnouncements(annonRes.data.filter((a: any) => a.author?.name === user?.name || a.author === user?.id));
      } catch (error) {
        console.error("error fetching faculty subjects:", error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user]);

  const filteredSubjects = subjects.filter(sub => 
    sub.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    sub.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-2">
             <div className="p-2 bg-[#10B981]/10 rounded-lg">
                <BookOpen className="text-[#10B981]" size={24} />
             </div>
             <h1 className="font-heading text-4xl font-bold">My Subjects</h1>
          </div>
          <p className="text-muted-foreground text-lg">Manage your assigned subjects, classes, and academic notices</p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-border/50 shadow-sm">
           <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <input 
                type="text" 
                placeholder="Search subjects by name or code..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-muted/30 rounded-lg border border-transparent focus:border-[#10B981]/20 focus:bg-white transition-all outline-none"
              />
           </div>
           <div className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredSubjects.length}</span> subjects
           </div>
        </div>

        {loading ? (
           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-48 bg-muted/20 animate-pulse rounded-xl border border-border/50" />
              ))}
           </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSubjects.map((subject, index) => (
              <motion.div 
                key={subject._id} 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group bg-white rounded-xl p-6 border border-border/50 hover:border-[#10B981]/20 shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-1 bg-[#10B981]/10 text-[#10B981] text-[10px] font-bold uppercase rounded tracking-wider">{subject.code}</span>
                    <TrendingUp className="text-muted-foreground/30 group-hover:text-[#10B981]/50 transition-colors" size={16} />
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-3 group-hover:text-[#10B981] transition-colors">{subject.name}</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users size={14} />
                      <span>{subject.students || 0} Students Assigned</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <FileText size={14} />
                      <span>{subject.assignments || 0} Active Assignments</span>
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-4 flex flex-col gap-2 border-t border-border/50">
                   <button
                     onClick={() => setExpandedSubject(expandedSubject === subject._id ? null : subject._id)}
                     className="w-full py-2 bg-muted/50 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                   >
                     {expandedSubject === subject._id ? 'Hide Details' : 'View Class Details'}
                   </button>
                   <Link 
                    to={`/faculty/add-notice?subject=${subject._id}`} 
                    className="w-full py-2 bg-[#10B981] text-white text-center rounded-lg text-sm font-medium hover:bg-[#059669] transition-all shadow-sm hover:shadow-[#10B981]/20"
                   >
                     Add Notice
                   </Link>
                </div>

                {expandedSubject === subject._id && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: 'auto' }} 
                    className="mt-4 pt-4 border-t border-dashed border-border/50"
                  >
                    <div className="mb-4">
                      <h4 className="text-[10px] font-bold text-muted-foreground uppercase mb-2 tracking-widest">Target Classes</h4>
                      <div className="flex gap-2 flex-wrap">
                        {subject.classes?.map((c: any) => (
                          <span key={c._id || c} className="px-3 py-1 bg-blue-50 text-blue-700 text-[11px] font-semibold rounded-full border border-blue-100">{c.name || c}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                        <h4 className="text-[10px] font-bold text-muted-foreground uppercase mb-2 tracking-widest">Recent Subject Notices</h4>
                        {announcements.slice(0, 2).map((notice) => (
                        <div key={notice._id} className="py-2 border-b border-border/10 last:border-0 last:pb-0">
                            <p className="text-sm font-medium line-clamp-1">{notice.title}</p>
                            <span className="text-[10px] text-muted-foreground">{notice.date ? format(new Date(notice.date), 'MMM dd, yyyy') : 'Recently Added'}</span>
                        </div>
                        ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}

            {filteredSubjects.length === 0 && (
               <div className="col-span-full py-20 text-center bg-white rounded-2xl border border-dashed border-border/50">
                  <div className="mb-4 flex justify-center">
                     <BookOpen size={48} className="text-muted-foreground/20" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">No Subjects Found</h3>
                  <p className="text-muted-foreground">Try adjusting your search or contact the admin for subject assignment.</p>
               </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
