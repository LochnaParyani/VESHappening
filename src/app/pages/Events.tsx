import { useState, useEffect } from "react";
import { Link } from "react-router";
import api from "../data/api";
import { Search, SlidersHorizontal, MapPin, Calendar, Users, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { format } from "date-fns";


type EventCategory = 'all' | 'technical' | 'cultural' | 'sports' | 'academic' | 'workshop' | 'hackathon';

export default function Events() {
  const [events, setEvents] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [userRegistrations, setUserRegistrations] = useState<string[]>([]);

  useEffect(() => {
    const fetchEventsAndRegistrations = async () => {
      try {
        const [eventsRes, regsRes] = await Promise.all([
          api.get('/events'),
          api.get('/registrations/myregistrations')
        ]);
        
        const mappedEvents = eventsRes.data.map((e: any) => ({
          id: e._id,
          category: (e.type || 'technical').toLowerCase(),
          title: e.title,
          shortDescription: e.description?.substring(0, 50) + '...',
          description: e.description,
          organizer: e.organizer?.name || 'VESIT',
          bannerImage: e.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop',
          attendees: e.registeredCount || 0,
          maxAttendees: e.maxParticipants || 100,
          venue: e.location || 'College Campus',
          date: e.date,
          time: '10:00 AM',
          registrationDeadline: e.date
        }));
        setEvents(mappedEvents);
        
        const regs = regsRes.data.map((r: any) => r.event?._id || r.event);
        setUserRegistrations(regs);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchEventsAndRegistrations();
  }, []);

  const filteredEvents = events.filter((event) => {
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.organizer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories: { value: EventCategory; label: string; color: string }[] = [
    { value: 'all', label: 'All Events', color: '#6B7280' },
    { value: 'hackathon', label: 'Hackathons', color: '#B91C1C' },
    { value: 'cultural', label: 'Cultural', color: '#8B5CF6' },
    { value: 'workshop', label: 'Workshops', color: '#F59E0B' },
    { value: 'sports', label: 'Sports', color: '#10B981' },
    { value: 'technical', label: 'Technical', color: '#3B82F6' },
    { value: 'academic', label: 'Academic', color: '#EC4899' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-heading text-4xl font-bold mb-3">Events</h1>
          <p className="text-muted-foreground text-lg">
            Discover and register for upcoming events and activities
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <input
              type="text"
              placeholder="Search events by name, organizer, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-xl border border-border/50 focus:border-primary/20 focus:shadow-lg focus:shadow-primary/5 transition-all outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category.value
                    ? 'text-white shadow-md'
                    : 'bg-white text-foreground border border-border/50 hover:border-border'
                }`}
                style={selectedCategory === category.value ? { backgroundColor: category.color } : {}}
              >
                {category.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event, index) => {
            const isRegistered = userRegistrations.includes(event.id);
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
              >
                <Link to={`/student/events/${event.id}`} className="block group h-full">
                  <div className="bg-white rounded-xl overflow-hidden border border-border/50 hover:border-[#B91C1C]/20 hover:shadow-xl hover:shadow-[#B91C1C]/5 transition-all h-full flex flex-col">
                    {/* Event Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={event.bannerImage}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      <div className="absolute top-3 right-3">
                        <span
                          className="px-3 py-1 rounded-full text-xs font-medium text-white backdrop-blur-sm"
                          style={{ backgroundColor: 'rgba(185, 28, 28, 0.9)' }}
                        >
                          {event.category}
                        </span>
                      </div>
                      {isRegistered && (
                        <div className="absolute top-3 left-3">
                          <span className="px-3 py-1 bg-green-500 text-white rounded-full text-xs font-medium">
                            Registered ✓
                          </span>
                        </div>
                      )}
                      {event.attendees !== undefined && event.maxAttendees && (
                        <div className="absolute bottom-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-xs font-medium">
                          {event.attendees}/{event.maxAttendees} attending
                        </div>
                      )}
                    </div>

                    {/* Event Details */}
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
                          <span>{event.date ? format(new Date(event.date), 'MMM dd, yyyy') : 'No Date'} • {event.time}</span>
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

                      <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          Register by {event.registrationDeadline ? format(new Date(event.registrationDeadline), 'MMM dd') : 'N/A'}
                        </span>
                        <Trophy size={16} className="text-[#F59E0B]" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <Trophy className="mx-auto text-muted-foreground mb-4" size={48} />
            <h3 className="font-heading text-xl font-semibold mb-2">No events found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
