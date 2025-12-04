import { useState } from 'react';
import { Briefcase, Eye, EyeOff, ArrowLeft, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

interface StaffLoginProps {
  onLogin: () => void;
  onBack: () => void;
}

const STAFF_PASSWORD = 'staff123';

const StaffLogin = ({ onLogin, onBack }: StaffLoginProps) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [attempts, setAttempts] = useState(3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password === STAFF_PASSWORD) {
      toast.success('Login successful!');
      onLogin();
    } else {
      const remaining = attempts - 1;
      setAttempts(remaining);
      setPassword('');
      
      if (remaining <= 0) {
        toast.error('Too many failed attempts. Returning to portal selection.');
        onBack();
      } else {
        toast.error(`Incorrect password. ${remaining} attempt${remaining !== 1 ? 's' : ''} remaining.`);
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
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground mb-2">
              Staff Login
            </h1>
            <p className="text-sm text-muted-foreground">
              Enter staff password to access marks management
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-11 pr-11"
                autoFocus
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
              Login to Staff Portal
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Default password: <code className="bg-muted px-2 py-1 rounded">staff123</code>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StaffLogin;
