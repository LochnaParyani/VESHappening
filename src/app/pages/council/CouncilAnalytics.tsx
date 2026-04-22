import { motion } from "motion/react";
import { TrendingUp, Users, Trophy, Calendar } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

export default function CouncilAnalytics() {
  const eventData = [
    { month: 'Jan', registrations: 45 },
    { month: 'Feb', registrations: 62 },
    { month: 'Mar', registrations: 88 },
    { month: 'Apr', registrations: 125 },
  ];

  const categoryData = [
    { category: 'Technical', count: 8 },
    { category: 'Cultural', count: 6 },
    { category: 'Workshop', count: 4 },
    { category: 'Hackathon', count: 3 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-heading text-4xl font-bold mb-3">Analytics</h1>
          <p className="text-muted-foreground text-lg">Track your council's performance</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white rounded-xl p-6 border border-border/50"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] rounded-lg">
                <Trophy className="text-[#F59E0B]" size={24} />
              </div>
              <TrendingUp className="text-[#10B981]" size={16} />
            </div>
            <div className="font-heading text-3xl font-bold mb-1">21</div>
            <p className="text-muted-foreground text-sm">Total Events</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-white rounded-xl p-6 border border-border/50"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#DBEAFE] to-[#BFDBFE] rounded-lg">
                <Users className="text-[#3B82F6]" size={24} />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold mb-1">1,248</div>
            <p className="text-muted-foreground text-sm">Total Participants</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="bg-white rounded-xl p-6 border border-border/50"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-[#FEF2F2] to-[#FEE2E2] rounded-lg">
                <TrendingUp className="text-[#B91C1C]" size={24} />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold mb-1">87%</div>
            <p className="text-muted-foreground text-sm">Registration Rate</p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-white rounded-xl p-6 border border-border/50"
          >
            <h3 className="font-heading text-lg font-semibold mb-6">Registration Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={eventData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="registrations" stroke="#F59E0B" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-white rounded-xl p-6 border border-border/50"
          >
            <h3 className="font-heading text-lg font-semibold mb-6">Events by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#F59E0B" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
