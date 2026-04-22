import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../../data/api";
import { Calendar, MapPin, Users, FileText, Clock, Tag, Image } from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../../context/AuthContext";

export default function CouncilAddEvent() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    venue: '',
    category: 'technical',
    registrationDeadline: '',
    maxAttendees: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/events', {
        title: formData.title,
        description: formData.description,
        date: formData.date,
        type: formData.category.charAt(0).toUpperCase() + formData.category.slice(1),
        location: formData.venue,
        maxParticipants: parseInt(formData.maxAttendees),
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop',
      });
      navigate('/council/events');
    } catch (error) {
      console.error("Failed to create event:", error);
      alert('Error creating event');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-6 lg:p-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-heading text-4xl font-bold mb-3">Create New Event</h1>
          <p className="text-muted-foreground text-lg">
            Submit an event for approval
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-xl p-8 lg:p-10 border border-border/50"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Event Title</label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter event title"
                  className="w-full pl-10 pr-4 py-3 bg-muted/30 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <div className="relative">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-muted/30 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none appearance-none"
                  required
                >
                  <option value="technical">Technical</option>
                  <option value="cultural">Cultural</option>
                  <option value="sports">Sports</option>
                  <option value="workshop">Workshop</option>
                  <option value="hackathon">Hackathon</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Event Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-muted/30 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Event Time</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <input
                    type="text"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    placeholder="e.g., 10:00 AM - 5:00 PM"
                    className="w-full pl-10 pr-4 py-3 bg-muted/30 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Venue</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <input
                  type="text"
                  name="venue"
                  value={formData.venue}
                  onChange={handleChange}
                  placeholder="Event location"
                  className="w-full pl-10 pr-4 py-3 bg-muted/30 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Registration Deadline</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <input
                    type="date"
                    name="registrationDeadline"
                    value={formData.registrationDeadline}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-muted/30 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Max Attendees</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <input
                    type="number"
                    name="maxAttendees"
                    value={formData.maxAttendees}
                    onChange={handleChange}
                    placeholder="Maximum capacity"
                    className="w-full pl-10 pr-4 py-3 bg-muted/30 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the event details, schedule, and what attendees can expect..."
                rows={6}
                className="w-full px-4 py-3 bg-muted/30 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none resize-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Event Banner</label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-[#F59E0B]/50 transition-colors cursor-pointer">
                <Image className="mx-auto text-muted-foreground mb-3" size={48} />
                <p className="text-muted-foreground mb-1">Click to upload or drag and drop</p>
                <p className="text-sm text-muted-foreground">PNG, JPG up to 10MB</p>
              </div>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                📝 Your event will be submitted for admin approval before going live
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate('/council/events')}
                className="flex-1 py-3 px-6 bg-white border border-border rounded-lg font-medium hover:bg-muted/30 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-6 bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white rounded-lg font-medium hover:shadow-lg hover:shadow-[#F59E0B]/20 transition-all"
              >
                Submit for Approval
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
