import { motion } from "motion/react";
import { Users, Download, Search } from "lucide-react";

export default function CouncilParticipants() {
  const participants = [
    { id: '1', name: 'Arjun Patel', email: 'arjun.patel@vesit.edu.in', rollNo: '2023BTECS001', event: 'Utsav 2026' },
    { id: '2', name: 'Priya Sharma', email: 'priya.sharma@vesit.edu.in', rollNo: '2023BTECS045', event: 'Utsav 2026' },
    { id: '3', name: 'Rahul Kumar', email: 'rahul.kumar@vesit.edu.in', rollNo: '2023BTECS089', event: 'Illusion 2026' },
    { id: '4', name: 'Sneha Desai', email: 'sneha.desai@vesit.edu.in', rollNo: '2023BTECS112', event: 'Illusion 2026' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-4xl font-bold mb-3">Participants</h1>
            <p className="text-muted-foreground text-lg">View and manage event registrations</p>
          </div>
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#F59E0B] text-white rounded-lg font-medium hover:bg-[#D97706] transition-all">
            <Download size={20} />
            Export CSV
          </button>
        </div>

        <div className="bg-white rounded-xl border border-border/50 overflow-hidden">
          <div className="p-6 border-b border-border/50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <input
                type="text"
                placeholder="Search participants..."
                className="w-full pl-10 pr-4 py-3 bg-muted/30 rounded-lg border border-transparent focus:border-primary/20 transition-all outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/30">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Roll Number</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Event</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {participants.map((participant, index) => (
                  <motion.tr
                    key={participant.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-muted/20 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center text-white font-semibold">
                          {participant.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="font-medium">{participant.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{participant.email}</td>
                    <td className="px-6 py-4 text-muted-foreground">{participant.rollNo}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-[#FFFBEB] text-[#F59E0B] rounded-md text-sm">
                        {participant.event}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-[#F59E0B] hover:text-[#D97706] font-medium text-sm">
                        View Details
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
