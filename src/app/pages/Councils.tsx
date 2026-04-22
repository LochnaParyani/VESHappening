import { useState } from "react";
import { mockCouncils } from "../data/mockData";
import { Users, Calendar, Trophy, Search } from "lucide-react";
import { motion } from "motion/react";

type CouncilCategory = 'all' | 'technical' | 'non-technical';

export default function Councils() {
  const [selectedCategory, setSelectedCategory] = useState<CouncilCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCouncils = mockCouncils.filter((council) => {
    const matchesCategory = selectedCategory === 'all' || council.category === selectedCategory;
    const matchesSearch = council.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         council.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const technicalCount = mockCouncils.filter(c => c.category === 'technical').length;
  const nonTechnicalCount = mockCouncils.filter(c => c.category === 'non-technical').length;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-heading text-4xl font-bold mb-3">Councils</h1>
          <p className="text-muted-foreground text-lg">
            Explore student councils and join the community
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              type="text"
              placeholder="Search councils..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white rounded-lg border border-border/50 focus:border-primary/20 focus:shadow-lg focus:shadow-primary/5 transition-all outline-none"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-[#B91C1C] to-[#991B1B] text-white shadow-lg shadow-[#B91C1C]/20'
                  : 'bg-white text-foreground border border-border/50 hover:border-[#B91C1C]/20'
              }`}
            >
              All ({mockCouncils.length})
            </button>
            <button
              onClick={() => setSelectedCategory('technical')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedCategory === 'technical'
                  ? 'bg-gradient-to-r from-[#B91C1C] to-[#991B1B] text-white shadow-lg shadow-[#B91C1C]/20'
                  : 'bg-white text-foreground border border-border/50 hover:border-[#B91C1C]/20'
              }`}
            >
              Technical ({technicalCount})
            </button>
            <button
              onClick={() => setSelectedCategory('non-technical')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedCategory === 'non-technical'
                  ? 'bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white shadow-lg shadow-[#F59E0B]/20'
                  : 'bg-white text-foreground border border-border/50 hover:border-[#F59E0B]/20'
              }`}
            >
              Non-Technical ({nonTechnicalCount})
            </button>
          </div>
        </motion.div>

        {/* Councils Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCouncils.map((council, index) => (
            <motion.div
              key={council.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
              className="group"
            >
              <div className="bg-white rounded-xl p-6 border border-border/50 hover:border-[#B91C1C]/20 hover:shadow-xl hover:shadow-[#B91C1C]/5 transition-all h-full flex flex-col">
                {/* Council Icon/Logo */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-heading text-xl font-bold"
                    style={{ backgroundColor: council.color }}
                  >
                    {council.name.substring(0, 2).toUpperCase()}
                  </div>
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      council.category === 'technical'
                        ? 'bg-[#FEF2F2] text-[#B91C1C]'
                        : 'bg-[#FFFBEB] text-[#F59E0B]'
                    }`}
                  >
                    {council.category}
                  </span>
                </div>

                {/* Council Name */}
                <h3 className="font-heading text-xl font-bold mb-2 group-hover:text-[#B91C1C] transition-colors">
                  {council.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 flex-1">
                  {council.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="p-2 bg-muted/50 rounded-lg">
                      <Users size={16} className="text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{council.members}</p>
                      <p className="text-xs text-muted-foreground">Members</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="p-2 bg-muted/50 rounded-lg">
                      <Calendar size={16} className="text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{council.upcomingEvents}</p>
                      <p className="text-xs text-muted-foreground">Events</p>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                {council.socialLink ? (
                  <a
                    href={council.socialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block text-center py-2.5 px-4 bg-gradient-to-r from-[#B91C1C] to-[#991B1B] text-white rounded-lg font-medium hover:shadow-lg hover:shadow-[#B91C1C]/20 transition-all"
                  >
                    View Page ↗
                  </a>
                ) : (
                  <button
                    disabled
                    className="w-full py-2.5 px-4 bg-muted text-muted-foreground rounded-lg font-medium cursor-not-allowed"
                  >
                    Coming Soon
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredCouncils.length === 0 && (
          <div className="text-center py-12">
            <Trophy className="mx-auto text-muted-foreground mb-4" size={48} />
            <h3 className="font-heading text-xl font-semibold mb-2">No councils found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
