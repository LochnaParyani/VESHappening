import { useParams, Link } from "react-router";
import { useEffect, useState } from "react";
import api from "../data/api";
import { Calendar, MapPin, Users, Clock, AlertCircle, ArrowLeft, CheckCircle, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { format } from "date-fns";

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState<any>(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventRes, regsRes] = await Promise.all([
          api.get(`/events/${id}`),
          api.get('/registrations/myregistrations')
        ]);
        
        const found = eventRes.data;
        if (found) {
          setEvent({
            id: found._id,
            category: (found.type || 'technical').toLowerCase(),
            title: found.title,
            description: found.description,
            organizer: found.organizer?.name || 'VESIT',
            bannerImage: found.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop',
            attendees: found.registeredCount || 0,
            maxAttendees: found.maxParticipants || 100,
            venue: found.location || 'College Campus',
            date: found.date,
            time: '10:00 AM',
            registrationDeadline: found.date
          });
        }
        
        const isReg = regsRes.data.some((r: any) => (r.event?._id || r.event) === id);
        setIsRegistered(isReg);
      } catch (error) {
        console.error("Error fetching event details:", error);
      } finally {
        setLoading(false);
      }
    };
    
    if (id) fetchData();
  }, [id]);

  if (loading) {
     return <div className="min-h-screen bg-background flex flex-col items-center justify-center"><p>Loading event details...</p></div>;
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center">
          <Trophy className="mx-auto text-muted-foreground mb-4" size={64} />
          <h1 className="font-heading text-2xl font-bold mb-2">Event Not Found</h1>
          <Link to="/student/events" className="text-[#B91C1C] hover:underline">
            ← Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const handleRegister = async () => {
    if (isRegistered) {
      alert("You are already registered for this event.");
      return;
    }
    
    try {
      await api.post('/registrations', { eventId: id });
      setIsRegistered(true);
      setEvent({ ...event, attendees: event.attendees + 1 });
      alert("Successfully registered!");
    } catch (error: any) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to register");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto p-6 lg:p-8">
        <Link to="/student/events" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft size={18} />
          Back to Events
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl overflow-hidden shadow-xl border border-border/50"
        >
          {/* Banner Image */}
          <div className="relative aspect-[21/9] w-full overflow-hidden">
            <img
              src={event.bannerImage}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-[#B91C1C] text-white rounded-full text-sm font-medium">
                  {event.category}
                </span>
                {isRegistered && (
                  <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm font-medium flex items-center gap-1">
                    <CheckCircle size={14} />
                    Registered
                  </span>
                )}
              </div>
              <h1 className="font-heading text-4xl lg:text-5xl font-bold text-white">
                {event.title}
              </h1>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 lg:p-10">
            {/* Event Info Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="p-4 bg-muted/30 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="text-[#B91C1C]" size={20} />
                  <span className="text-xs text-muted-foreground">Date</span>
                </div>
                <p className="font-semibold">{event.date ? format(new Date(event.date), 'MMM dd, yyyy') : 'TBA'}</p>
              </div>

              <div className="p-4 bg-muted/30 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="text-[#F59E0B]" size={20} />
                  <span className="text-xs text-muted-foreground">Time</span>
                </div>
                <p className="font-semibold">{event.time}</p>
              </div>

              <div className="p-4 bg-muted/30 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="text-[#10B981]" size={20} />
                  <span className="text-xs text-muted-foreground">Venue</span>
                </div>
                <p className="font-semibold">{event.venue}</p>
              </div>

              <div className="p-4 bg-muted/30 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="text-[#3B82F6]" size={20} />
                  <span className="text-xs text-muted-foreground">Organizer</span>
                </div>
                <p className="font-semibold">{event.organizer}</p>
              </div>
            </div>

            {/* Registration Deadline Alert */}
            <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-xl mb-8">
              <div className="flex items-start gap-3">
                <AlertCircle className="text-orange-600 mt-0.5 flex-shrink-0" size={20} />
                <div>
                  <p className="font-semibold text-orange-900">Registration Deadline</p>
                  <p className="text-orange-700 text-sm">
                    {event.registrationDeadline ? format(new Date(event.registrationDeadline), 'EEEE, MMMM dd, yyyy') : 'TBA'}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="font-heading text-2xl font-bold mb-4">About the Event</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {event.description}
              </p>
            </div>

            {/* Attendance Stats */}
            {event.attendees !== undefined && event.maxAttendees && (
              <div className="mb-8 p-6 bg-gradient-to-br from-[#FEF2F2] to-[#FFFBEB] rounded-xl border border-[#B91C1C]/10">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold">Attendance</span>
                  <span className="text-sm text-muted-foreground">
                    {event.attendees} / {event.maxAttendees} registered
                  </span>
                </div>
                <div className="w-full bg-white rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#B91C1C] to-[#F59E0B]"
                    style={{ width: `${(event.attendees / event.maxAttendees) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Register Button */}
            <button
              onClick={handleRegister}
              disabled={isRegistered}
              className={`w-full py-4 px-6 rounded-xl font-semibold transition-all ${
                isRegistered
                  ? 'bg-gray-600 hover:bg-gray-700 text-white cursor-not-allowed opacity-80'
                  : 'bg-gradient-to-r from-[#B91C1C] to-[#991B1B] text-white hover:shadow-lg hover:shadow-[#B91C1C]/20'
              }`}
            >
              {isRegistered ? 'Already Registered' : 'Register for Event'}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
