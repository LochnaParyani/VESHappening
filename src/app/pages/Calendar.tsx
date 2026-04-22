import { useState, useEffect } from "react";
import api from "../data/api";
import { ChevronLeft, ChevronRight, BookOpen, FileText, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { format } from "date-fns";

type CalendarType = 'academic' | 'faculty' | 'council';

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [calendarType, setCalendarType] = useState<CalendarType>('academic');
  const [calendarEvents, setCalendarEvents] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventsRes, annonRes] = await Promise.all([
          api.get('/events'),
          api.get('/announcements')
        ]);

        const mappedEvents = eventsRes.data.map((e: any) => ({
          id: e._id,
          title: e.title,
          date: new Date(e.date),
          type: 'council',
          subType: e.type,
          color: '#10B981'
        }));

        const mappedAnnouncements = annonRes.data.map((a: any) => {
          let type = 'academic';
          let color = '#B91C1C';
          
          if (a.type === 'Academic') {
            type = 'academic';
            color = '#B91C1C';
          } else if (a.author?.role === 'Faculty') {
            type = 'faculty';
            color = '#F59E0B';
          } else if (a.author?.role === 'Council') {
            type = 'council';
            color = '#3B82F6';
          }

          return {
            id: a._id,
            title: a.title,
            date: new Date(a.date),
            type,
            subType: a.type,
            color
          };
        });

        setCalendarEvents([...mappedEvents, ...mappedAnnouncements]);
      } catch (error) {
        console.error("Error fetching calendar data:", error);
      }
    };
    fetchData();
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDate(null);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDate(null);
  };

  const getEventsForDate = (date: Date) => {
    return calendarEvents.filter(event =>
      event.type === calendarType &&
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
    );
  };

  const handleDateClick = (day: number) => {
    const date = new Date(year, month, day);
    setSelectedDate(date);
  };

  const selectedEvents = selectedDate ? getEventsForDate(selectedDate) : [];
  const monthName = format(currentDate, 'MMMM yyyy');

  const upcomingEvents = calendarEvents
    .filter(e => e.type === calendarType && e.date >= new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 5);

  const calendarTabs = [
    { type: 'academic' as CalendarType, label: 'Academic Calendar', icon: BookOpen, color: '#B91C1C', bgColor: '#FEF2F2' },
    { type: 'faculty' as CalendarType, label: 'Faculty Notices', icon: FileText, color: '#F59E0B', bgColor: '#FFFBEB' },
    { type: 'council' as CalendarType, label: 'Council Events', icon: Trophy, color: '#10B981', bgColor: '#F0FDF4' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-heading text-4xl font-bold mb-3">Calendar</h1>
          <p className="text-muted-foreground text-lg">
            Track academic deadlines, faculty notices, and council events
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {calendarTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = calendarType === tab.type;
            return (
              <button
                key={tab.type}
                onClick={() => {
                  setCalendarType(tab.type);
                  setSelectedDate(null);
                }}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  isActive
                    ? 'border-current shadow-lg'
                    : 'border-transparent bg-white hover:border-border'
                }`}
                style={isActive ? { borderColor: tab.color, backgroundColor: tab.bgColor } : {}}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: isActive ? tab.color : '#F3F4F6', color: isActive ? 'white' : tab.color }}
                  >
                    <Icon size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold" style={{ color: isActive ? tab.color : undefined }}>
                      {tab.label}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {tab.type === 'academic' && 'Assignments, exams, vivas, deadlines'}
                  {tab.type === 'faculty' && 'Official notices, forms, placement'}
                  {tab.type === 'council' && 'Workshops, fests, hackathons, events'}
                </p>
              </button>
            );
          })}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-xl p-6 border border-border/50">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading text-2xl font-bold">{monthName}</h2>
                <div className="flex gap-2">
                  <button
                    onClick={previousMonth}
                    className="p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextMonth}
                    className="p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center font-semibold text-muted-foreground py-2 text-sm">
                    {day}
                  </div>
                ))}

                {Array.from({ length: startingDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square" />
                ))}

                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const date = new Date(year, month, day);
                  const events = getEventsForDate(date);
                  const isSelected = selectedDate?.getDate() === day &&
                                    selectedDate?.getMonth() === month &&
                                    selectedDate?.getFullYear() === year;
                  const isToday = date.toDateString() === new Date().toDateString();

                  const activeTab = calendarTabs.find(t => t.type === calendarType);

                  return (
                    <button
                       key={day}
                      onClick={() => handleDateClick(day)}
                      className={`aspect-square p-2 rounded-lg border transition-all ${
                        isSelected
                          ? 'shadow-md'
                          : isToday
                          ? 'border-2'
                          : events.length > 0
                          ? 'bg-muted/30 border-border hover:bg-muted/50'
                          : 'border-border hover:bg-muted/30'
                      }`}
                      style={
                        isSelected
                          ? { backgroundColor: activeTab?.bgColor, borderColor: activeTab?.color }
                          : isToday
                          ? { borderColor: activeTab?.color }
                          : {}
                      }
                    >
                      <div className="text-sm font-medium mb-1">{day}</div>
                      <div className="flex flex-wrap gap-0.5 justify-center">
                        {events.slice(0, 3).map((event, idx) => (
                          <div
                            key={idx}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: isSelected ? activeTab?.color : event.color }}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 bg-white rounded-xl p-4 border border-border/50">
              <div className="flex flex-wrap gap-4">
                {calendarType === 'academic' && (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#B91C1C]" />
                      <span className="text-sm text-muted-foreground">Exams</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#DC2626]" />
                      <span className="text-sm text-muted-foreground">Viva</span>
                    </div>
                  </>
                )}
                {calendarType === 'faculty' && (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                      <span className="text-sm text-muted-foreground">Deadlines</span>
                    </div>
                  </>
                )}
                {calendarType === 'council' && (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#10B981]" />
                      <span className="text-sm text-muted-foreground">Workshops</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl p-6 border border-border/50">
              <h3 className="font-heading font-semibold mb-4">
                {selectedDate
                  ? format(selectedDate, 'MMMM dd, yyyy')
                  : 'Select a date'
                }
              </h3>

              {selectedEvents.length > 0 ? (
                <div className="space-y-3">
                  {selectedEvents.map((event) => (
                    <div key={event.id} className="p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: event.color }} />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm line-clamp-2">{event.title}</p>
                          <span className="inline-block mt-1 px-2 py-0.5 bg-white rounded text-xs text-muted-foreground">
                            {event.subType}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : selectedDate ? (
                <p className="text-sm text-muted-foreground">No events scheduled</p>
              ) : (
                <p className="text-sm text-muted-foreground">Click a date to view events</p>
              )}
            </div>

            <div className="bg-white rounded-xl p-6 border border-border/50">
              <h3 className="font-heading font-semibold mb-4">Upcoming</h3>
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: event.color }} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm line-clamp-2">{event.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {format(event.date, 'MMM dd, yyyy')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
