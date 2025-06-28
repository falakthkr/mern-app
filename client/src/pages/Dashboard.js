import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, Users, User, Table, LayoutDashboard } from 'lucide-react';

const Sidebar = ({ user, onLogout }) => (
  <aside className="w-64 bg-white border-r h-screen fixed top-0 left-0 flex flex-col">
    <div className="flex items-center h-16 px-6 border-b">
      <span className="font-bold text-lg text-primary-700">MERN Dashboard</span>
    </div>
    <nav className="flex-1 px-4 py-6 space-y-2">
      <Link to="/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-primary-50">
        <LayoutDashboard className="w-5 h-5" /> Dashboard
      </Link>
      <Link to="/employees" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-primary-50">
        <Table className="w-5 h-5" /> Employees
      </Link>
      {user?.role === 'admin' && (
        <Link to="/users" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-primary-50">
          <Users className="w-5 h-5" /> Users
        </Link>
      )}
      <Link to="/profile" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-primary-50">
        <User className="w-5 h-5" /> Profile
      </Link>
    </nav>
    <button onClick={onLogout} className="btn-secondary m-4 flex items-center gap-2">
      <LogOut className="w-4 h-4" /> Logout
    </button>
  </aside>
);

const Topbar = ({ user }) => (
  <header className="h-16 bg-white border-b flex items-center justify-between pl-72 pr-8 fixed top-0 left-0 right-0 z-10">
    <div className="text-lg font-semibold">Welcome, {user?.firstName} {user?.lastName}</div>
    <div className="text-sm text-gray-500">Role: {user?.role}</div>
  </header>
);

const Dashboard = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar user={user} onLogout={handleLogout} />
      <Topbar user={user} />
      <main className="pl-72 pt-20 pr-8 pb-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card p-6">
              <div className="font-semibold mb-2">User Info</div>
              <div>Email: {user?.email}</div>
              <div>Name: {user?.firstName} {user?.lastName}</div>
              <div>Role: {user?.role}</div>
            </div>
            <div className="card p-6">
              <div className="font-semibold mb-2">Quick Links</div>
              <ul className="list-disc list-inside text-primary-700">
                <li><Link to="/employees" className="hover:underline">View Employees</Link></li>
                {user?.role === 'admin' && <li><Link to="/users" className="hover:underline">Manage Users</Link></li>}
                <li><Link to="/profile" className="hover:underline">Your Profile</Link></li>
              </ul>
            </div>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
};

export default Dashboard; 