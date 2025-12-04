import { useState } from 'react';
import { StudentProvider } from '@/contexts/StudentContext';
import PortalSelection from '@/components/PortalSelection';
import AdminLogin from '@/components/AdminLogin';
import AdminDashboard from '@/components/AdminDashboard';
import StudentPortal from '@/components/StudentPortal';

type View = 'portal-selection' | 'admin-login' | 'admin-dashboard' | 'student-portal';

const Index = () => {
  const [currentView, setCurrentView] = useState<View>('portal-selection');

  const handlePortalSelect = (portal: 'admin' | 'student') => {
    if (portal === 'admin') {
      setCurrentView('admin-login');
    } else {
      setCurrentView('student-portal');
    }
  };

  const handleAdminLogin = () => {
    setCurrentView('admin-dashboard');
  };

  const handleBack = () => {
    setCurrentView('portal-selection');
  };

  return (
    <StudentProvider>
      {currentView === 'portal-selection' && (
        <PortalSelection onSelectPortal={handlePortalSelect} />
      )}
      {currentView === 'admin-login' && (
        <AdminLogin onLogin={handleAdminLogin} onBack={handleBack} />
      )}
      {currentView === 'admin-dashboard' && (
        <AdminDashboard onLogout={handleBack} />
      )}
      {currentView === 'student-portal' && (
        <StudentPortal onBack={handleBack} />
      )}
    </StudentProvider>
  );
};

export default Index;
