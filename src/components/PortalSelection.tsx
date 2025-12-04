import { Shield, GraduationCap, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PortalSelectionProps {
  onSelectPortal: (portal: 'admin' | 'student') => void;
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
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Admin Portal */}
          <Button
            variant="portal"
            className="h-auto p-8 flex flex-col items-center text-center group"
            onClick={() => onSelectPortal('admin')}
          >
            <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Shield className="w-8 h-8 text-primary-foreground" />
            </div>
            <h2 className="text-xl font-display font-semibold text-foreground mb-2">
              Admin Portal
            </h2>
            <p className="text-sm text-muted-foreground">
              Manage student records, add new entries, update information, and perform searches
            </p>
          </Button>

          {/* Student Portal */}
          <Button
            variant="portal"
            className="h-auto p-8 flex flex-col items-center text-center group"
            onClick={() => onSelectPortal('student')}
          >
            <div className="w-16 h-16 rounded-xl gradient-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <GraduationCap className="w-8 h-8 text-accent-foreground" />
            </div>
            <h2 className="text-xl font-display font-semibold text-foreground mb-2">
              Student Portal
            </h2>
            <p className="text-sm text-muted-foreground">
              View your academic record, marks, and CGPA using your roll number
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
