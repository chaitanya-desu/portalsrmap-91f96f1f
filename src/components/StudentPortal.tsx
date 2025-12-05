import { GraduationCap, ArrowLeft, User, Building, TrendingUp, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Student, SUBJECT_NAMES, SubjectMarks, getGrade, getGradePoint } from '@/types/student';
import { useStudents } from '@/contexts/StudentContext';

interface StudentPortalProps {
  onBack: () => void;
  student: Student;
}

const StudentPortal = ({ onBack, student: initialStudent }: StudentPortalProps) => {
  const { getStudentByRoll } = useStudents();
  const student = getStudentByRoll(initialStudent.roll) || initialStudent;

  // Calculate average marks
  const avgMarks = Object.values(student.subjects).reduce((a, b) => a + b, 0) / 6;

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
        {/* Student Info Card */}
        <div className="bg-card rounded-2xl shadow-card overflow-hidden animate-scale-in mb-6">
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
              <BookOpen className="w-6 h-6 text-secondary mx-auto mb-2" />
              <p className="text-xs text-muted-foreground mb-1">Avg Marks</p>
              <p className="font-semibold text-foreground">{avgMarks.toFixed(1)}</p>
            </div>
            
            <div className="bg-muted rounded-xl p-4 text-center">
              <TrendingUp className="w-6 h-6 text-accent mx-auto mb-2" />
              <p className="text-xs text-muted-foreground mb-1">CGPA</p>
              <p className="font-semibold text-foreground">{student.cgpa.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Subject-wise Marks */}
        <div className="bg-card rounded-2xl shadow-card p-6 animate-scale-in">
          <h3 className="text-lg font-display font-semibold text-foreground mb-4">
            Subject-wise Performance
          </h3>
          <div className="space-y-3">
            {(Object.keys(SUBJECT_NAMES) as (keyof SubjectMarks)[]).map((key) => {
              const marks = student.subjects[key];
              const grade = getGrade(marks);
              const gradePoint = getGradePoint(marks);
              
              return (
                <div key={key} className="bg-muted rounded-xl p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-foreground">{SUBJECT_NAMES[key]}</p>
                      <p className="text-sm text-muted-foreground">Marks: {marks}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg font-bold ${
                        grade === 'O' || grade === 'A+' ? 'text-green-600' :
                        grade === 'A' || grade === 'B+' ? 'text-blue-600' :
                        grade === 'B' || grade === 'C' ? 'text-amber-600' :
                        grade === 'P' ? 'text-orange-600' : 'text-red-600'
                      }`}>
                        {grade}
                      </p>
                      <p className="text-xs text-muted-foreground">GP: {gradePoint}</p>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-2 h-2 bg-muted-foreground/20 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        marks >= 90 ? 'bg-green-500' :
                        marks >= 70 ? 'bg-blue-500' :
                        marks >= 50 ? 'bg-amber-500' :
                        marks >= 40 ? 'bg-orange-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${marks}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Grade Scale Reference */}
          <div className="mt-6 p-4 bg-muted rounded-xl">
            <p className="text-sm font-medium text-foreground mb-2">Grade Scale</p>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 text-xs text-center">
              {[
                { grade: 'O', range: '90+', gp: 10 },
                { grade: 'A+', range: '80-89', gp: 9 },
                { grade: 'A', range: '70-79', gp: 8 },
                { grade: 'B+', range: '60-69', gp: 7 },
                { grade: 'B', range: '50-59', gp: 6 },
                { grade: 'C', range: '45-49', gp: 5 },
                { grade: 'P', range: '40-44', gp: 4 },
                { grade: 'F', range: '<40', gp: 0 },
              ].map((item) => (
                <div key={item.grade} className="bg-background rounded p-2">
                  <p className="font-semibold text-foreground">{item.grade}</p>
                  <p className="text-muted-foreground">{item.range}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentPortal;
