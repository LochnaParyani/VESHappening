import { useState, useEffect } from "react";
import api from "../../data/api";
import { User } from "../../context/AuthContext";
import { Check, X, Shield, RefreshCw } from "lucide-react";

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '', email: '', password: '', role: 'Student', department: '', class: '', council: '', year: ''
  });

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUpdate = async (userId: string, role: string, isVerified: boolean) => {
    try {
      await api.put(`/users/${userId}`, { role, isVerified });
      fetchUsers();
    } catch (error) {
      console.error(error);
      alert('Failed to update user');
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/users', newUser);
      alert('User created successfully');
      setNewUser({ name: '', email: '', password: '', role: 'Student', department: '', class: '', council: '', year: '' });
      setIsCreating(false);
      fetchUsers();
    } catch (error: any) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to create user');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 lg:p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="font-heading text-4xl font-bold mb-3">Users</h1>
            <p className="text-muted-foreground text-lg">Manage students, faculty, and council members</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setIsCreating(!isCreating)}
              className="flex items-center gap-2 px-4 py-2 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors font-medium"
            >
              {isCreating ? 'Cancel' : '+ Create User'}
            </button>
            <button 
              onClick={fetchUsers}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-border/50 rounded-lg hover:bg-muted transition-colors"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </div>

        {isCreating && (
          <div className="bg-white rounded-xl border border-border/50 p-6 mb-8">
            <h2 className="font-heading text-xl font-semibold mb-4">Create New Account</h2>
            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required type="text" placeholder="Full Name" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} className="px-4 py-2 border rounded-lg outline-none focus:border-[#3B82F6]" />
                <input required type="email" placeholder="Email Address" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} className="px-4 py-2 border rounded-lg outline-none focus:border-[#3B82F6]" />
                <input required type="password" placeholder="Password" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} className="px-4 py-2 border rounded-lg outline-none focus:border-[#3B82F6]" />
                <select value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})} className="px-4 py-2 border rounded-lg outline-none focus:border-[#3B82F6]">
                  <option value="Student">Student</option>
                  <option value="Council">Council</option>
                  <option value="Faculty">Faculty</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(newUser.role === 'Student' || newUser.role === 'Faculty') && (
                  <input type="text" placeholder="Department ID" value={newUser.department} onChange={e => setNewUser({...newUser, department: e.target.value})} className="px-4 py-2 border rounded-lg outline-none focus:border-[#3B82F6]" />
                )}
                {newUser.role === 'Student' && (
                  <>
                    <input type="text" placeholder="Class ID" value={newUser.class} onChange={e => setNewUser({...newUser, class: e.target.value})} className="px-4 py-2 border rounded-lg outline-none focus:border-[#3B82F6]" />
                    <input type="text" placeholder="Year" value={newUser.year} onChange={e => setNewUser({...newUser, year: e.target.value})} className="px-4 py-2 border rounded-lg outline-none focus:border-[#3B82F6]" />
                  </>
                )}
                {newUser.role === 'Council' && (
                  <input type="text" placeholder="Council ID" value={newUser.council} onChange={e => setNewUser({...newUser, council: e.target.value})} className="px-4 py-2 border rounded-lg outline-none focus:border-[#3B82F6]" />
                )}
              </div>
              
              <button type="submit" className="px-6 py-2 bg-[#10B981] text-white rounded-lg font-medium hover:bg-[#059669] transition-colors">
                Save User
              </button>
            </form>
          </div>
        )}
        
        {loading ? (
          <div className="text-center py-12"><p className="text-muted-foreground">Loading users...</p></div>
        ) : (
          <div className="bg-white rounded-xl border border-border/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-muted/50 border-b border-border/50">
                  <tr>
                    <th className="px-6 py-4 font-medium text-muted-foreground">Name</th>
                    <th className="px-6 py-4 font-medium text-muted-foreground">Email</th>
                    <th className="px-6 py-4 font-medium text-muted-foreground">Role</th>
                    <th className="px-6 py-4 font-medium text-muted-foreground">Status</th>
                    <th className="px-6 py-4 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {users.map((u: any) => (
                    <tr key={u._id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-4 font-medium">{u.name}</td>
                      <td className="px-6 py-4 text-muted-foreground">{u.email}</td>
                      <td className="px-6 py-4">
                        <select 
                          className="px-2 py-1 rounded bg-muted/50 border border-border/50 text-sm"
                          value={u.role}
                          onChange={(e) => handleUpdate(u._id, e.target.value, u.isVerified)}
                        >
                          <option value="Student">Student</option>
                          <option value="Council">Council</option>
                          <option value="Faculty">Faculty</option>
                          <option value="Admin">Admin</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        {u.isVerified ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            <Check size={14} /> Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                            <Shield size={14} /> Pending
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => handleUpdate(u._id, u.role, !u.isVerified)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                            u.isVerified 
                              ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                              : 'bg-green-50 text-green-600 hover:bg-green-100'
                          }`}
                        >
                          {u.isVerified ? 'Revoke Access' : 'Verify User'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
