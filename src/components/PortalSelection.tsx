import { Shield, GraduationCap, BookOpen, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PortalSelectionProps {
  onSelectPortal: (portal: 'admin' | 'student' | 'staff') => void;
}

const PortalSelection = ({ onSelectPortal }: PortalSelectionProps) => {
  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
      <div className="max-w-4xl w-full animate-fade-in">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-2xl gradient-secondary flex items-center justify-center shadow-elevated">
              <BookOpen className="w-10 h-10 text-secondary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
            Student Record Management
          </h1>
          <p className="text-lg text-primary-foreground/70 max-w-xl mx-auto">
            A comprehensive system for managing student records, grades, and academic performance
          </p>
        </div>

        {/* Portal Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Admin Portal */}
          <Button
            variant="portal"
            className="h-auto p-6 flex flex-col items-center text-center group"
            onClick={() => onSelectPortal('admin')}
          >
            <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Shield className="w-7 h-7 text-primary-foreground" />
            </div>
            <h2 className="text-lg font-display font-semibold text-foreground mb-2">
              Admin Portal
            </h2>
            <p className="text-sm text-muted-foreground">
              Full management access: add, edit, delete, and search records
            </p>
          </Button>

          {/* Staff Portal */}
          <Button
            variant="portal"
            className="h-auto p-6 flex flex-col items-center text-center group"
            onClick={() => onSelectPortal('staff')}
          >
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Briefcase className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-lg font-display font-semibold text-foreground mb-2">
              Staff Portal
            </h2>
            <p className="text-sm text-muted-foreground">
              Edit student marks only with auto CGPA calculation
            </p>
          </Button>

          {/* Student Portal */}
          <Button
            variant="portal"
            className="h-auto p-6 flex flex-col items-center text-center group"
            onClick={() => onSelectPortal('student')}
          >
            <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <GraduationCap className="w-7 h-7 text-accent-foreground" />
            </div>
            <h2 className="text-lg font-display font-semibold text-foreground mb-2">
              Student Portal
            </h2>
            <p className="text-sm text-muted-foreground">
              View your academic record using roll number and password
            </p>
          </Button>
        </div>

        {/* Footer */}
        <p className="text-center text-primary-foreground/50 text-sm mt-12">
          SRMS v2.0 • Secure & Reliable Academic Management
        </p>
      </div>
    </div>
  );
};

export default PortalSelection;
