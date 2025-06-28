import React from 'react';
import Dashboard from './Dashboard';
import { useAuth } from '../contexts/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  return (
    <Dashboard>
      <div className="card p-6 mt-8 max-w-lg mx-auto">
        <h2 className="text-xl font-semibold mb-4">Your Profile</h2>
        <div className="space-y-2">
          <div><span className="font-medium">Name:</span> {user?.firstName} {user?.lastName}</div>
          <div><span className="font-medium">Email:</span> {user?.email}</div>
          <div><span className="font-medium">Role:</span> {user?.role}</div>
        </div>
      </div>
    </Dashboard>
  );
};

export default Profile; 