import { useState } from 'react';
import { StudentProvider } from '@/contexts/StudentContext';
import PortalSelection from '@/components/PortalSelection';
import AdminLogin from '@/components/AdminLogin';
import AdminDashboard from '@/components/AdminDashboard';
import StudentLogin from '@/components/StudentLogin';
import StudentPortal from '@/components/StudentPortal';
import StaffLogin from '@/components/StaffLogin';
import StaffDashboard from '@/components/StaffDashboard';
import { Student } from '@/types/student';

type View = 'portal-selection' | 'admin-login' | 'admin-dashboard' | 'student-login' | 'student-portal' | 'staff-login' | 'staff-dashboard';

const Index = () => {
  const [currentView, setCurrentView] = useState<View>('portal-selection');
  const [loggedInStudent, setLoggedInStudent] = useState<Student | null>(null);

  const handlePortalSelect = (portal: 'admin' | 'student' | 'staff') => {
    if (portal === 'admin') {
      setCurrentView('admin-login');
    } else if (portal === 'staff') {
      setCurrentView('staff-login');
    } else {
      setCurrentView('student-login');
    }
  };

  const handleAdminLogin = () => {
    setCurrentView('admin-dashboard');
  };

  const handleStaffLogin = () => {
    setCurrentView('staff-dashboard');
  };

  const handleStudentLogin = (student: Student) => {
    setLoggedInStudent(student);
    setCurrentView('student-portal');
  };

  const handleBack = () => {
    setCurrentView('portal-selection');
    setLoggedInStudent(null);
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
      {currentView === 'student-login' && (
        <StudentLogin onLogin={handleStudentLogin} onBack={handleBack} />
      )}
      {currentView === 'student-portal' && loggedInStudent && (
        <StudentPortal onBack={handleBack} student={loggedInStudent} />
      )}
      {currentView === 'staff-login' && (
        <StaffLogin onLogin={handleStaffLogin} onBack={handleBack} />
      )}
      {currentView === 'staff-dashboard' && (
        <StaffDashboard onLogout={handleBack} />
      )}
    </StudentProvider>
  );
};

export default Index;
