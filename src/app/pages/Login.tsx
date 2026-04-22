import { useState } from "react";
import { useNavigate } from "react-router";
import { LogIn, UserPlus, Mail, Lock, GraduationCap, Users, BookOpen, Shield, User as UserIcon } from "lucide-react";
import { motion } from "motion/react";
import { UserRole } from "../data/mockData";
import { useAuth } from "../context/AuthContext";
import api from "../data/api";

const roleCards = [
  {
    role: 'student' as UserRole,
    title: 'Student',
    description: 'View and register for events',
    icon: GraduationCap,
    gradient: 'from-[#B91C1C] to-[#991B1B]',
    bgGradient: 'from-[#FEF2F2] to-[#FEE2E2]'
  },
  {
    role: 'council' as UserRole,
    title: 'Council Head',
    description: 'Manage council events',
    icon: Users,
    gradient: 'from-[#F59E0B] to-[#D97706]',
    bgGradient: 'from-[#FFFBEB] to-[#FEF3C7]'
  },
  {
    role: 'faculty' as UserRole,
    title: 'Faculty',
    description: 'Post deadlines and notices',
    icon: BookOpen,
    gradient: 'from-[#10B981] to-[#059669]',
    bgGradient: 'from-[#F0FDF4] to-[#DCFCE7]'
  },
  {
    role: 'admin' as UserRole,
    title: 'Admin',
    description: 'Platform control',
    icon: Shield,
    gradient: 'from-[#3B82F6] to-[#2563EB]',
    bgGradient: 'from-[#EFF6FF] to-[#DBEAFE]'
  }
];

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [isSignUp, setIsSignUp] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [department, setDepartment] = useState("");
  const [className, setClassName] = useState("");
  const [year, setYear] = useState("");
  const [rollNo, setRollNo] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (selectedRole === 'student' && !email.endsWith('@ves.ac.in')) {
      setError("Students must use a @ves.ac.in email address.");
      return;
    }

    if (isSignUp) {
      try {
        const payload = {
          name,
          email,
          password,
          role: selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1),
          department,
          className,
          year,
          rollNo
        };
        await api.post('/auth/signup', payload);
        alert('Signup successful! Please login.');
        setIsSignUp(false);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to sign up');
      }
    } else {
      const loggedInUser = await login(email, password);
      if (loggedInUser) {
        navigate(`/${loggedInUser.role.toLowerCase()}/dashboard`);
      } else {
        setError("Invalid credentials or access not verified");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FEF2F2] via-white to-[#FFFBEB] flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#B91C1C]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F59E0B]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-7xl pt-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#B91C1C] to-[#991B1B] shadow-xl">
              <span className="font-heading text-white text-2xl font-bold">V</span>
            </div>
            <div>
              <h1 className="font-heading text-5xl font-bold text-foreground">VESHappening</h1>
              <p className="text-muted-foreground text-lg">VESIT College Platform</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {roleCards.map((card, index) => {
            const Icon = card.icon;
            const isSelected = selectedRole === card.role;
            return (
               <motion.button
                key={card.role}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                onClick={() => setSelectedRole(card.role)}
                className={`p-6 rounded-2xl border-2 transition-all text-left ${
                  isSelected
                    ? 'border-current shadow-lg scale-105'
                    : 'border-transparent bg-white/60 hover:bg-white hover:shadow-md'
                }`}
                style={isSelected ? { borderColor: '#B91C1C' } : {}}
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${card.gradient}`}
                >
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="font-heading text-lg font-bold mb-1">{card.title}</h3>
                <p className="text-sm text-muted-foreground">{card.description}</p>
              </motion.button>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-md mx-auto bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-8 mb-10"
        >
          <div className="mb-6">
            <h2 className="font-heading text-2xl font-bold mb-2">
              {roleCards.find(r => r.role === selectedRole)?.title} {isSignUp ? 'Sign Up' : 'Login'}
            </h2>
            <p className="text-muted-foreground">
              {isSignUp ? 'Create your account to continue' : 'Enter your credentials to continue'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rahul Sharma"
                    className="w-full pl-10 pr-4 py-2 bg-muted/50 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@ves.ac.in"
                  className="w-full pl-10 pr-4 py-2 bg-muted/50 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none"
                  required
                />
              </div>
            </div>

             {isSignUp && selectedRole === 'student' && (
               <>
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium mb-1">Department</label>
                     <input
                       type="text"
                       value={department}
                       onChange={(e) => setDepartment(e.target.value)}
                       placeholder="e.g. IT"
                       className="w-full px-4 py-2 bg-muted/50 rounded-lg border border-transparent outline-none"
                       required={selectedRole === 'student'}
                     />
                   </div>
                   <div>
                     <label className="block text-sm font-medium mb-1">Class</label>
                     <input
                       type="text"
                       value={className}
                       onChange={(e) => setClassName(e.target.value)}
                       placeholder="e.g. TE INFT B"
                       className="w-full px-4 py-2 bg-muted/50 rounded-lg border border-transparent outline-none"
                       required={selectedRole === 'student'}
                     />
                   </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4 mt-4">
                   <div>
                     <label className="block text-sm font-medium mb-1">Year</label>
                     <input
                       type="text"
                       value={year}
                       onChange={(e) => setYear(e.target.value)}
                       placeholder="Third Year"
                       className="w-full px-4 py-2 bg-muted/50 rounded-lg border border-transparent outline-none"
                       required={selectedRole === 'student'}
                     />
                   </div>
                   <div>
                     <label className="block text-sm font-medium mb-1">Roll No</label>
                     <input
                       type="text"
                       value={rollNo}
                       onChange={(e) => setRollNo(e.target.value)}
                       placeholder="D15A-45"
                       className="w-full px-4 py-2 bg-muted/50 rounded-lg border border-transparent outline-none"
                       required={selectedRole === 'student'}
                     />
                   </div>
                 </div>
               </>
             )}

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-4 py-2 bg-muted/50 rounded-lg border border-transparent focus:border-primary/20 focus:bg-white transition-all outline-none"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 bg-gradient-to-r from-[#B91C1C] to-[#991B1B] text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 mt-2"
            >
              {isSignUp ? <UserPlus size={18} /> : <LogIn size={18} />}
              {isSignUp ? 'Sign Up' : 'Sign In as ' + roleCards.find(r => r.role === selectedRole)?.title}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-[#B91C1C] text-sm hover:underline"
            >
              {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </button>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
