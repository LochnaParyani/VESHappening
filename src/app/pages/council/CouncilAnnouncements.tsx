import { Plus, X, Megaphone } from "lucide-react";
import { useState, useEffect } from "react";
import api from "../../data/api";
import { format } from "date-fns";

export default function CouncilAnnouncements() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '', targetType: 'College', targetClass: '' });
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');

  const classMap: Record<string, { subjects: string[], classes: string[] }> = {
    'CMPN': { subjects: ['DSA', 'AOA', 'OS'], classes: ['SE CMPN A', 'SE CMPN B', 'TE CMPN A'] },
    'INFT': { subjects: ['Web Dev', 'OS', 'CN'], classes: ['SE INFT A', 'TE INFT B'] },
    'EXTC': { subjects: ['Signals', 'Microprocessors'], classes: ['BE EXTC', 'TE EXTC'] },
    'AIDS': { subjects: ['AI', 'ML', 'Data Science'], classes: ['SE AIDS A', 'TE AIDS A'] },
    'AURO': { subjects: ['Automation', 'Robotics'], classes: ['SE AURO A'] },
    'ECS': { subjects: ['Digital Logic', 'Comp Arch'], classes: ['SE ECS A'] }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const res = await api.get('/announcements');
      setAnnouncements(res.data);
    } catch (e) { console.error(e); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/announcements', { ...formData, type: 'Council' });
      setShowForm(false);
      setFormData({ title: '', content: '', targetType: 'College', targetClass: '' });
      setSelectedDept('');
      setSelectedSubject('');
      fetchAnnouncements();
    } catch (e) {
      alert("Failed to create announcement");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-6 lg:p-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-4xl font-bold mb-3">Announcements</h1>
            <p className="text-muted-foreground text-lg">Post updates for your council members or college</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white rounded-lg font-medium hover:shadow-lg transition-all">
            {showForm ? <X size={20} /> : <Plus size={20} />}
            {showForm ? "Cancel" : "New Announcement"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-border shadow-sm space-y-4">
            <h3 className="font-semibold text-lg">Create Announcement</h3>
            <input 
              required
              type="text" 
              placeholder="Title" 
              className="w-full p-3 border rounded-lg outline-none focus:border-[#F59E0B]/50"
              value={formData.title} 
              onChange={e => setFormData({...formData, title: e.target.value})} 
            />
            <textarea 
              required
              rows={4} 
              placeholder="Contents..." 
              className="w-full p-3 border rounded-lg outline-none focus:border-[#F59E0B]/50"
              value={formData.content}
              onChange={e => setFormData({...formData, content: e.target.value})} 
            />
            
            <div className="space-y-3">
              <label className="block text-sm font-medium">Send Announcement To:</label>
              <div className="flex gap-4">
                 <label className="flex items-center gap-2 cursor-pointer">
                   <input type="radio" checked={formData.targetType==='College'} onChange={() => setFormData({...formData, targetType:'College', targetClass: ''})} /> 
                   <span>Entire College</span>
                 </label>
                 <label className="flex items-center gap-2 cursor-pointer">
                   <input type="radio" checked={formData.targetType==='Class'} onChange={() => setFormData({...formData, targetType:'Class'})} /> 
                   <span>Particular Class</span>
                 </label>
                 <label className="flex items-center gap-2 cursor-pointer">
                   <input type="radio" checked={formData.targetType==='CouncilMembers'} onChange={() => setFormData({...formData, targetType:'CouncilMembers', targetClass: ''})} /> 
                   <span>Council Members Only</span>
                 </label>
              </div>

              {formData.targetType === 'Class' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-orange-50/50 rounded-lg border border-orange-100">
                  <select
                    value={selectedDept}
                    onChange={(e) => {
                      setSelectedDept(e.target.value);
                      setSelectedSubject('');
                      setFormData(prev => ({ ...prev, targetClass: '' }));
                    }}
                    className="p-2 bg-white rounded border border-orange-200 outline-none text-sm"
                    required
                  >
                    <option value="">Dept</option>
                    {Object.keys(classMap).map(dept => <option key={dept} value={dept}>{dept}</option>)}
                  </select>

                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="p-2 bg-white rounded border border-orange-200 outline-none text-sm"
                    required
                    disabled={!selectedDept}
                  >
                    <option value="">Subject</option>
                    {selectedDept && classMap[selectedDept].subjects.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>

                  <select
                    value={formData.targetClass}
                    onChange={(e) => setFormData({...formData, targetClass: e.target.value})}
                    className="p-2 bg-white rounded border border-orange-200 outline-none text-sm"
                    required
                    disabled={!selectedSubject}
                  >
                    <option value="">Class</option>
                    {selectedDept && classMap[selectedDept].classes.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              )}
            </div>

            <div className="pt-2">
              <button type="submit" className="w-full sm:w-auto px-10 py-3 bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white rounded-lg font-medium hover:shadow-lg transition-all">
                Publish Announcement
              </button>
            </div>
          </form>
        )}

        <div className="space-y-4">
          {announcements.map(a => (
            <div key={a._id} className="bg-white p-6 rounded-lg border border-border/50">
              <div className="flex items-start gap-4">
                  <div className="p-3 bg-orange-50 rounded-lg text-[#F59E0B] shrink-0">
                    <Megaphone size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{a.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2 mt-1">{a.content}</p>
                    <div className="flex gap-4 text-xs font-medium text-gray-500">
                      <span>{a.date ? format(new Date(a.date), 'PPp') : 'Recently'}</span>
                      <span>•</span>
                      <span className="text-[#F59E0B]">{a.targetType === 'CouncilMembers' ? "Council Members Only" : "Entire College"}</span>
                    </div>
                  </div>
              </div>
            </div>
          ))}
          {announcements.length === 0 && !showForm && (
            <div className="bg-white rounded-xl p-12 border border-border/50 text-center">
              <p className="text-muted-foreground">You haven't posted any announcements yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
