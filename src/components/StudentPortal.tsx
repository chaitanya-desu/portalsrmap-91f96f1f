import { GraduationCap, ArrowLeft, User, Building, Award, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Student } from '@/types/student';
import { useStudents } from '@/contexts/StudentContext';

interface StudentPortalProps {
  onBack: () => void;
  student: Student;
}

const StudentPortal = ({ onBack, student: initialStudent }: StudentPortalProps) => {
  // Get fresh data from context in case marks were updated
  const { getStudentByRoll } = useStudents();
  const student = getStudentByRoll(initialStudent.roll) || initialStudent;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-hero py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            className="mb-4 text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Logout
          </Button>
          
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center shadow-card">
              <GraduationCap className="w-7 h-7 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold text-primary-foreground">
                Student Portal
              </h1>
              <p className="text-primary-foreground/70 text-sm">
                Welcome, {student.name}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-4 -mt-4">
        {/* Student Record */}
        <div className="bg-card rounded-2xl shadow-card overflow-hidden animate-scale-in">
          <div className="gradient-primary p-6 text-center">
            <div className="w-20 h-20 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-primary-foreground" />
            </div>
            <h2 className="text-2xl font-display font-bold text-primary-foreground mb-1">
              {student.name}
            </h2>
            <p className="text-primary-foreground/80">Roll No: {student.roll}</p>
          </div>

          <div className="p-6 grid sm:grid-cols-3 gap-4">
            <div className="bg-muted rounded-xl p-4 text-center">
              <Building className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-xs text-muted-foreground mb-1">Department</p>
              <p className="font-semibold text-foreground">{student.dept}</p>
            </div>
            
            <div className="bg-muted rounded-xl p-4 text-center">
              <Award className="w-6 h-6 text-secondary mx-auto mb-2" />
              <p className="text-xs text-muted-foreground mb-1">Marks</p>
              <p className="font-semibold text-foreground">{student.marks.toFixed(2)}</p>
            </div>
            
            <div className="bg-muted rounded-xl p-4 text-center">
              <TrendingUp className="w-6 h-6 text-accent mx-auto mb-2" />
              <p className="text-xs text-muted-foreground mb-1">CGPA</p>
              <p className="font-semibold text-foreground">{student.cgpa.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentPortal;
