import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardSidebar from '../../Component/Dashboard/DashboardSidebar';
import DashboardContent from '../../Component/Dashboard/DashboardContent';
import './Dashboard.css';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('analytics');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      const isSignedIn = localStorage.getItem('isSignedIn');
      const employee = localStorage.getItem('employee');
      
      if (!isSignedIn || !employee) {
        navigate('/Account');
        return;
      }
      setIsAuthenticated(true);
    };
    
    checkAuth();
  }, [navigate]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex flex-col md:flex-row h-screen font-sans relative">
      <DashboardSidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <DashboardContent 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
    </div>
  );
};

export default Dashboard;