import { Link } from "react-router";
import { useEffect, useState } from "react";
import api from "../data/api";
import { Trophy, Calendar, MapPin, Users } from "lucide-react";
import { motion } from "motion/react";
import { format } from "date-fns";

export default function MyRegistrations() {
  const [registeredEvents, setRegisteredEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const { data } = await api.get('/registrations/myregistrations');
        const events = data.map((reg: any) => {
          const e = reg.event;
          return {
            id: e._id,
            category: (e.type || 'technical').toLowerCase(),
            title: e.title,
            shortDescription: e.description?.substring(0, 50) + '...',
            organizer: e.organizer?.name || 'VESIT',
            bannerImage: e.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop',
            venue: e.location || 'College Campus',
            date: e.date,
            time: '10:00 AM'
          };
        });
        setRegisteredEvents(events);
      } catch (error) {
        console.error("Error fetching registrations:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRegistrations();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-heading text-4xl font-bold mb-3">My Registrations</h1>
          <p className="text-muted-foreground text-lg">
            Events you've registered for
          </p>
        </motion.div>

        {loading ? (
          <div className="text-center py-12"><p className="text-muted-foreground">Loading...</p></div>
        ) : registeredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {registeredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
              >
                <Link to={`/events/${event.id}`} className="block group h-full">
                  <div className="bg-white rounded-xl overflow-hidden border border-border/50 hover:border-[#B91C1C]/20 hover:shadow-xl hover:shadow-[#B91C1C]/5 transition-all h-full flex flex-col">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={event.bannerImage}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      <div className="absolute top-3 right-3">
                        <span className="px-3 py-1 bg-green-500 text-white rounded-full text-xs font-medium">
                          Registered ✓
                        </span>
                      </div>
                      <div className="absolute top-3 left-3">
                        <span
                          className="px-3 py-1 rounded-full text-xs font-medium text-white backdrop-blur-sm"
                          style={{ backgroundColor: 'rgba(185, 28, 28, 0.9)' }}
                        >
                          {event.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-heading text-lg font-bold mb-2 group-hover:text-[#B91C1C] transition-colors line-clamp-2">
                        {event.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
                        {event.shortDescription}
                      </p>

                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-[#B91C1C]" />
                          <span>{event.date ? format(new Date(event.date), 'MMM dd, yyyy') : 'TBA'} • {event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={16} className="text-[#F59E0B]" />
                          <span>{event.venue}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users size={16} className="text-[#10B981]" />
                          <span>{event.organizer}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-16"
          >
            <Trophy className="mx-auto text-muted-foreground mb-4" size={64} />
            <h2 className="font-heading text-2xl font-bold mb-2">No registrations yet</h2>
            <p className="text-muted-foreground mb-6">Start exploring events and register to get started</p>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#B91C1C] to-[#991B1B] text-white rounded-lg font-medium hover:shadow-lg hover:shadow-[#B91C1C]/20 transition-all"
            >
              Browse Events
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
