import { useState } from 'react';
import { GraduationCap, ArrowLeft, Search, User, Building, Award, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStudents } from '@/contexts/StudentContext';
import { Student } from '@/types/student';
import { toast } from 'sonner';

interface StudentPortalProps {
  onBack: () => void;
}

const StudentPortal = ({ onBack }: StudentPortalProps) => {
  const [rollNumber, setRollNumber] = useState('');
  const [student, setStudent] = useState<Student | null>(null);
  const [searched, setSearched] = useState(false);
  const { getStudentByRoll } = useStudents();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const roll = parseInt(rollNumber);
    
    if (isNaN(roll) || roll <= 0) {
      toast.error('Please enter a valid roll number');
      return;
    }

    const found = getStudentByRoll(roll);
    setStudent(found || null);
    setSearched(true);
    
    if (!found) {
      toast.error(`No record found for roll number ${roll}`);
    }
  };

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
            Back to Portal Selection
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
                View your academic record
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-4 -mt-4">
        {/* Search Card */}
        <div className="bg-card rounded-2xl shadow-card p-6 mb-6 animate-slide-up">
          <h2 className="text-lg font-display font-semibold text-foreground mb-4">
            Find Your Record
          </h2>
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="number"
                placeholder="Enter your Roll Number"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                className="pl-11"
              />
            </div>
            <Button type="submit" size="lg">
              Search
            </Button>
          </form>
        </div>

        {/* Student Record */}
        {searched && student && (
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
        )}

        {searched && !student && (
          <div className="bg-card rounded-2xl shadow-card p-12 text-center animate-scale-in">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-display font-semibold text-foreground mb-2">
              No Record Found
            </h3>
            <p className="text-muted-foreground">
              Please check your roll number and try again.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default StudentPortal;
