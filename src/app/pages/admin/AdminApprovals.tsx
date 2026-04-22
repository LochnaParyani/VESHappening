import { useState, useEffect } from "react";
import api from "../../data/api";
import { CheckCircle, XCircle, Eye } from "lucide-react";

export default function AdminApprovals() {
  const [pendingEvents, setPendingEvents] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const eventsRes = await api.get('/events');
      setPendingEvents(eventsRes.data.filter((e: any) => e.status === 'pending'));
    } catch (e) {
      console.error(e);
    }
  };

  const handleEventApproval = async (id: string, newStatus: string) => {
    try {
      await api.put(`/events/${id}`, { status: newStatus });
      fetchData();
    } catch(e) { console.error(e); }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        <div>
          <h1 className="font-heading text-4xl font-bold mb-3">Approvals</h1>
          <p className="text-muted-foreground text-lg">Review and approve pending events submissions</p>
        </div>

        {/* Pending Events */}
        <div>
          <h2 className="font-heading text-2xl font-bold mb-4">Pending Events</h2>
          {pendingEvents.length > 0 ? (
            <div className="space-y-4">
              {pendingEvents.map((event) => (
                <div key={event._id} className="bg-white rounded-xl p-6 border border-border/50">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-heading text-lg font-semibold mb-2">{event.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        Submitted by: <span className="font-medium">{event.organizer?.name || 'Unknown'}</span>
                      </p>
                      <p className="text-sm text-muted-foreground">{event.description}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleEventApproval(event._id, 'Upcoming')} className="flex items-center gap-2 px-4 py-2 bg-[#10B981] text-white rounded-lg hover:bg-[#059669] transition-colors">
                      <CheckCircle size={16} />
                      Approve
                    </button>
                    <button onClick={() => handleEventApproval(event._id, 'rejected')} className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors">
                      <XCircle size={16} />
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-12 border border-border/50 text-center">
              <CheckCircle className="mx-auto text-[#10B981] mb-3" size={48} />
              <p className="text-muted-foreground">No pending event approvals</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
