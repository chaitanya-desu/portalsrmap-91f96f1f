import { useState } from 'react';
import { GraduationCap, Eye, EyeOff, ArrowLeft, Lock, Hash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStudents } from '@/contexts/StudentContext';
import { Student } from '@/types/student';
import { toast } from 'sonner';

interface StudentLoginProps {
  onLogin: (student: Student) => void;
  onBack: () => void;
}

const StudentLogin = ({ onLogin, onBack }: StudentLoginProps) => {
  const [rollNumber, setRollNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [attempts, setAttempts] = useState(3);
  const { validateStudentLogin } = useStudents();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const roll = parseInt(rollNumber);
    if (isNaN(roll) || roll <= 0) {
      toast.error('Please enter a valid roll number');
      return;
    }

    const student = validateStudentLogin(roll, password);
    
    if (student) {
      toast.success(`Welcome, ${student.name}!`);
      onLogin(student);
    } else {
      const remaining = attempts - 1;
      setAttempts(remaining);
      setPassword('');
      
      if (remaining <= 0) {
        toast.error('Too many failed attempts. Returning to portal selection.');
        onBack();
      } else {
        toast.error(`Invalid credentials. ${remaining} attempt${remaining !== 1 ? 's' : ''} remaining.`);
      }
    }
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-scale-in">
        <Button
          variant="ghost"
          className="mb-6 text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
          onClick={onBack}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Portal Selection
        </Button>

        <div className="bg-card rounded-2xl shadow-elevated p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-xl gradient-accent flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-8 h-8 text-accent-foreground" />
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground mb-2">
              Student Login
            </h1>
            <p className="text-sm text-muted-foreground">
              Enter your roll number and password to access your records
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="number"
                placeholder="Roll Number"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                className="pl-11"
                autoFocus
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-11 pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Login
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Default password format: <code className="bg-muted px-2 py-1 rounded">pass{'{roll}'}</code>
              <br />
              e.g., Roll 101 → password: <code className="bg-muted px-2 py-1 rounded">pass101</code>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;
