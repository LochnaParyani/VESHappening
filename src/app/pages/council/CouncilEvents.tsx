import { Link } from "react-router";
import { mockEvents, mockCouncils } from "../../data/mockData";
import { Plus, Calendar, Users, CheckCircle, Clock } from "lucide-react";
import { motion } from "motion/react";
import { format } from "date-fns";
import { useAuth } from "../../context/AuthContext";

export default function CouncilEvents() {
  const { user } = useAuth();
  const userCouncil = mockCouncils.find(c => c.id === user?.councilId);
  const councilEvents = mockEvents.filter(e => e.councilId === user?.councilId);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-4xl font-bold mb-3">My Events</h1>
            <p className="text-muted-foreground text-lg">
              Manage events for {userCouncil?.name}
            </p>
          </div>
          <Link
            to="/council/add-event"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white rounded-lg font-medium hover:shadow-lg transition-all"
          >
            <Plus size={20} />
            Create Event
          </Link>
        </div>

        <div className="grid gap-6">
          {councilEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 border border-border/50 hover:border-[#F59E0B]/20 hover:shadow-lg transition-all"
            >
              <div className="flex gap-6">
                <img
                  src={event.bannerImage}
                  alt={event.title}
                  className="w-48 h-32 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-heading text-xl font-bold">{event.title}</h3>
                        {event.status === 'pending' && (
                          <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-sm rounded-md flex items-center gap-1">
                            <Clock size={14} />
                            Pending Approval
                          </span>
                        )}
                        {event.status === 'approved' && (
                          <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-md flex items-center gap-1">
                            <CheckCircle size={14} />
                            Approved
                          </span>
                        )}
                      </div>
                      <p className="text-muted-foreground mb-3">{event.shortDescription}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {format(new Date(event.date), 'MMM dd, yyyy')}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users size={14} />
                          {event.attendees || 0}/{event.maxAttendees} registered
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/events/${event.id}`}
                      className="px-4 py-2 bg-muted/50 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      to={`/council/participants?event=${event.id}`}
                      className="px-4 py-2 bg-[#F59E0B] text-white rounded-lg text-sm font-medium hover:bg-[#D97706] transition-colors"
                    >
                      View Participants
                    </Link>
                    <button className="px-4 py-2 bg-muted/50 rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
