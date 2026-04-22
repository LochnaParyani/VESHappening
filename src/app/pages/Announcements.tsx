import { useState, useEffect } from "react";
import api from "../data/api";
import { BookOpen, FileText, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { format } from "date-fns";

export default function Announcements() {
  const [announcements, setAnnouncements] = useState<any[]>([]);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const { data } = await api.get('/announcements');
        setAnnouncements(data);
      } catch (error) {
        console.error("Error fetching announcements:", error);
      }
    };
    fetchAnnouncements();
  }, []);

  const academicAnnouncements = announcements.filter(a => a.type === 'Academic');
  const facultyAnnouncements = announcements.filter(a => a.author?.role === 'Faculty' && a.type !== 'Academic');
  const councilAnnouncements = announcements.filter(a => a.author?.role === 'Council');

  const getPriorityStyles = (type: string) => {
    switch (type) {
      case 'Urgent':
        return 'bg-red-50 border-red-200 text-red-700';
      case 'Event':
        return 'bg-yellow-50 border-yellow-200 text-yellow-700';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-heading text-4xl font-bold mb-3">Announcements</h1>
          <p className="text-muted-foreground text-lg">
            Stay updated with academic, faculty, and council announcements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Academic Announcements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="bg-gradient-to-br from-[#FEF2F2] to-white rounded-xl p-6 border border-[#B91C1C]/20 mb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-[#B91C1C] rounded-lg">
                  <BookOpen className="text-white" size={20} />
                </div>
                <h2 className="font-heading text-xl font-bold">Academic</h2>
              </div>
            </div>

            <div className="space-y-4">
              {academicAnnouncements.map((announcement, index) => (
                <motion.div
                  key={announcement._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="bg-white rounded-xl p-5 border border-border/50 hover:border-[#B91C1C]/20 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="font-heading font-semibold text-foreground flex-1 leading-tight">
                      {announcement.title}
                    </h3>
                    <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getPriorityStyles(announcement.type)}`}>
                      {announcement.type}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                    {announcement.content}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{announcement.author?.name}</span>
                    <span>{format(new Date(announcement.date), 'MMM dd, yyyy')}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Faculty Announcements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-[#FFFBEB] to-white rounded-xl p-6 border border-[#F59E0B]/20 mb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-[#F59E0B] rounded-lg">
                  <FileText className="text-white" size={20} />
                </div>
                <h2 className="font-heading text-xl font-bold">Faculty</h2>
              </div>
            </div>

            <div className="space-y-4">
              {facultyAnnouncements.map((announcement, index) => (
                <motion.div
                  key={announcement._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="bg-white rounded-xl p-5 border border-border/50 hover:border-[#F59E0B]/20 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="font-heading font-semibold text-foreground flex-1 leading-tight">
                      {announcement.title}
                    </h3>
                    <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getPriorityStyles(announcement.type)}`}>
                      {announcement.type}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                    {announcement.content}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{announcement.author?.name}</span>
                    <span>{format(new Date(announcement.date), 'MMM dd, yyyy')}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Council Announcements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="bg-gradient-to-br from-[#F0FDF4] to-white rounded-xl p-6 border border-[#10B981]/20 mb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-[#10B981] rounded-lg">
                  <Trophy className="text-white" size={20} />
                </div>
                <h2 className="font-heading text-xl font-bold">Councils</h2>
              </div>
            </div>

            <div className="space-y-4">
              {councilAnnouncements.map((announcement, index) => (
                <motion.div
                  key={announcement._id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="bg-white rounded-xl p-5 border border-border/50 hover:border-[#10B981]/20 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="font-heading font-semibold text-foreground flex-1 leading-tight">
                      {announcement.title}
                    </h3>
                    <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getPriorityStyles(announcement.type)}`}>
                      {announcement.type}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                    {announcement.content}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{announcement.author?.name}</span>
                    <span>{format(new Date(announcement.date), 'MMM dd, yyyy')}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
