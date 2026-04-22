import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";
import api from "../../data/api";
import { FileText, Tag, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../../context/AuthContext";

export default function FacultyAddNotice() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const subjectId = searchParams.get('subject');
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'Academic',
    priority: 'low',
    targetType: 'College',
    targetClass: ''
  });

  const [selectedDept, setSelectedDept] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [prefilledSubject, setPrefilledSubject] = useState<any>(null);

  useEffect(() => {
    if (subjectId) {
      const fetchSubject = async () => {
        try {
          const res = await api.get(`/subjects/${subjectId}`);
          setPrefilledSubject(res.data);
          setFormData(prev => ({
            ...prev,
            targetType: 'Class',
            targetClass: res.data.classes?.[0]?._id || ''
          }));
        } catch (error) {
          console.error("error fetching prefilled subject:", error);
        }
      };
      fetchSubject();
    }
  }, [subjectId]);

  const classMap: Record<string, { subjects: string[], classes: string[] }> = {
    'CMPN': { subjects: ['DSA', 'AOA', 'OS'], classes: ['SE CMPN A', 'SE CMPN B', 'TE CMPN A'] },
    'INFT': { subjects: ['Web Dev', 'OS', 'CN'], classes: ['SE INFT A', 'TE INFT B'] },
    'EXTC': { subjects: ['Signals', 'Microprocessors'], classes: ['BE EXTC', 'TE EXTC'] },
    'AIDS': { subjects: ['AI', 'ML', 'Data Science'], classes: ['SE AIDS A', 'TE AIDS A'] },
    'AURO': { subjects: ['Automation', 'Robotics'], classes: ['SE AURO A'] },
    'ECS': { subjects: ['Digital Logic', 'Comp Arch'], classes: ['SE ECS A'] }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/announcements', formData);
      navigate('/faculty/dashboard');
    } catch (error) {
      console.error("Failed to post notice:", error);
      alert('Error positing notice');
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
          <h1 className="font-heading text-4xl font-bold mb-3">Add Notice / Deadline</h1>
          <p className="text-muted-foreground text-lg">Post academic notices and deadlines for students</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-xl p-8 lg:p-10 border border-border/50"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Notice Title</label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter notice title"
                  className="w-full pl-10 pr-4 py-3 bg-muted/30 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-muted/30 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none appearance-none"
                    required
                  >
                    <option value="Academic">Academic</option>
                    <option value="General">General</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Priority</label>
                <div className="relative">
                  <AlertTriangle className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-muted/30 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none appearance-none"
                    required
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">Send Notice To</label>
              {prefilledSubject && (
                <div className="mb-4">
                   <p className="text-sm font-medium text-[#10B981] flex items-center gap-2">
                     <FileText size={16} />
                     Posting for Subject: <span className="font-bold">{prefilledSubject.name}</span>
                   </p>
                </div>
              )}

              <div className="flex gap-6 mb-4">
                {!prefilledSubject && (
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="targetType"
                      value="College"
                      checked={formData.targetType === 'College'}
                      onChange={handleChange}
                      className="w-4 h-4 text-primary"
                    />
                    <span>Entire College</span>
                  </label>
                )}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="targetType"
                    value="Class"
                    checked={formData.targetType === 'Class' || !!prefilledSubject}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary"
                    disabled={!!prefilledSubject}
                  />
                  <span>{prefilledSubject ? 'Subject Classes' : 'Particular Class'}</span>
                </label>
              </div>
            </div>

            {formData.targetType === 'Class' && !prefilledSubject && (
              <div className="grid sm:grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg border border-border/50">
                  <div>
                    <label className="block text-xs font-medium mb-1 text-muted-foreground uppercase tracking-wider">Department</label>
                    <select
                      value={selectedDept}
                      onChange={(e) => {
                        setSelectedDept(e.target.value);
                        setSelectedSubject('');
                        setFormData(prev => ({ ...prev, targetClass: '' }));
                      }}
                      className="w-full px-3 py-2 bg-white rounded-md border border-border outline-none focus:border-[#10B981]/50 text-sm"
                      required
                    >
                      <option value="">Select Dept</option>
                      {Object.keys(classMap).map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1 text-muted-foreground uppercase tracking-wider">Subject</label>
                    <select
                      value={selectedSubject}
                      onChange={(e) => setSelectedSubject(e.target.value)}
                      className="w-full px-3 py-2 bg-white rounded-md border border-border outline-none focus:border-[#10B981]/50 text-sm"
                      required
                      disabled={!selectedDept}
                    >
                      <option value="">Select Subject</option>
                      {selectedDept && classMap[selectedDept].subjects.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1 text-muted-foreground uppercase tracking-wider">Target Class</label>
                    <select
                      name="targetClass"
                      value={formData.targetClass}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-white rounded-md border border-border outline-none focus:border-[#10B981]/50 text-sm"
                      required
                      disabled={!selectedSubject}
                    >
                      <option value="">Select Class</option>
                      {selectedDept && classMap[selectedDept].classes.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
              </div>
            )}

            {prefilledSubject && prefilledSubject.classes?.length > 0 && (
               <div className="space-y-3 p-4 bg-muted/30 rounded-lg border border-border/50">
                  <label className="block text-xs font-medium mb-1 text-muted-foreground uppercase">Target Class (from subject)</label>
                  <div className="flex flex-wrap gap-2">
                    {prefilledSubject.classes.map((cls: any) => (
                      <button
                        key={cls._id}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, targetClass: cls._id }))}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          formData.targetClass === cls._id 
                          ? 'bg-[#10B981] text-white shadow-md' 
                          : 'bg-white border border-border text-foreground hover:border-[#10B981]/50'
                        }`}
                      >
                        {cls.name}
                      </button>
                    ))}
                  </div>
               </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2">Notice Content</label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="Enter the full details of this notice or deadline..."
                rows={8}
                className="w-full px-4 py-3 bg-muted/30 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none resize-none"
                required
              />
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                📝 The notice will be immediately visible to all students based on their notification preferences.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
               <button
                type="button"
                onClick={() => navigate('/faculty/dashboard')}
                className="flex-1 py-3 px-6 bg-white border border-border rounded-lg font-medium hover:bg-muted/30 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-6 bg-gradient-to-r from-[#10B981] to-[#059669] text-white rounded-lg font-medium hover:shadow-lg hover:shadow-[#10B981]/20 transition-all"
              >
                Publish Notice
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
