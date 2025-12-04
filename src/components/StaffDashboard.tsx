import { useState } from 'react';
import { Briefcase, ArrowLeft, Edit, Users, Search, X, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStudents } from '@/contexts/StudentContext';
import { Student, CGPA_DIVISOR, calculateCGPA } from '@/types/student';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface StaffDashboardProps {
  onLogout: () => void;
}

const StaffDashboard = ({ onLogout }: StaffDashboardProps) => {
  const { students, updateStudentMarks, searchStudents } = useStudents();
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [newMarks, setNewMarks] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Student[] | null>(null);

  const openEditModal = (student: Student) => {
    setEditingStudent(student);
    setNewMarks(student.marks.toString());
    setShowEditModal(true);
  };

  const handleUpdateMarks = () => {
    if (!editingStudent) return;

    const marks = parseFloat(newMarks);
    if (isNaN(marks) || marks < 0 || marks > 100) {
      toast.error('Please enter valid marks (0-100)');
      return;
    }

    const success = updateStudentMarks(editingStudent.roll, marks);

    if (success) {
      const newCgpa = calculateCGPA(marks);
      toast.success(`Marks updated! New CGPA: ${newCgpa.toFixed(2)}`);
      setShowEditModal(false);
      setEditingStudent(null);
      setNewMarks('');
    } else {
      toast.error('Failed to update marks');
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setSearchResults(null);
      return;
    }

    // Search by name or roll
    const roll = parseInt(searchQuery);
    let results: Student[];

    if (!isNaN(roll)) {
      results = searchStudents({ type: 'roll', exactValue: roll });
    } else {
      results = searchStudents({ type: 'name', query: searchQuery });
    }

    setSearchResults(results);
    if (results.length === 0) {
      toast.info('No students found');
    }
  };

  const displayedStudents = searchResults ?? students;

  // Preview CGPA calculation
  const previewCgpa = newMarks ? calculateCGPA(parseFloat(newMarks) || 0) : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-600 to-orange-600 py-6 px-4 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shadow-card">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-white">
                Staff Dashboard
              </h1>
              <p className="text-white/70 text-sm">
                Marks Management • {students.length} student{students.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            className="text-white/70 hover:text-white hover:bg-white/10"
            onClick={onLogout}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-4">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by name or roll number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11"
            />
          </div>
          <Button type="submit">Search</Button>
          {searchResults && (
            <Button variant="outline" onClick={() => { setSearchResults(null); setSearchQuery(''); }}>
              <X className="w-4 h-4" />
              Clear
            </Button>
          )}
        </form>

        {/* Info Note */}
        <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mb-6">
          <p className="text-sm text-amber-800 dark:text-amber-200">
            <strong>Note:</strong> As staff, you can only edit student marks. CGPA is automatically calculated using the formula: <code className="bg-amber-100 dark:bg-amber-900 px-1 rounded">CGPA = marks / {CGPA_DIVISOR}</code>
          </p>
        </div>

        {/* Students Table */}
        <div className="bg-card rounded-2xl shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left p-4 font-semibold text-foreground">Roll</th>
                  <th className="text-left p-4 font-semibold text-foreground">Name</th>
                  <th className="text-left p-4 font-semibold text-foreground">Department</th>
                  <th className="text-left p-4 font-semibold text-foreground">Marks</th>
                  <th className="text-left p-4 font-semibold text-foreground">CGPA</th>
                  <th className="text-center p-4 font-semibold text-foreground">Edit Marks</th>
                </tr>
              </thead>
              <tbody>
                {displayedStudents.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-muted-foreground">
                      <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      No students found
                    </td>
                  </tr>
                ) : (
                  displayedStudents.map((student) => (
                    <tr key={student.roll} className="border-t border-border hover:bg-muted/50 transition-colors">
                      <td className="p-4 font-medium text-foreground">{student.roll}</td>
                      <td className="p-4 text-foreground">{student.name}</td>
                      <td className="p-4 text-foreground">{student.dept}</td>
                      <td className="p-4 text-foreground">{student.marks.toFixed(2)}</td>
                      <td className="p-4 text-foreground">{student.cgpa.toFixed(2)}</td>
                      <td className="p-4">
                        <div className="flex justify-center">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => openEditModal(student)}
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Edit Marks Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Edit Marks</DialogTitle>
          </DialogHeader>
          {editingStudent && (
            <div className="space-y-4 mt-4">
              <div className="bg-muted rounded-xl p-4">
                <p className="text-sm text-muted-foreground">Student</p>
                <p className="font-semibold text-foreground">{editingStudent.name}</p>
                <p className="text-sm text-muted-foreground">Roll: {editingStudent.roll} • Dept: {editingStudent.dept}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Current Marks: {editingStudent.marks.toFixed(2)}
                </label>
                <Input
                  type="number"
                  placeholder="Enter new marks (0-100)"
                  value={newMarks}
                  onChange={(e) => setNewMarks(e.target.value)}
                  min="0"
                  max="100"
                  step="0.01"
                />
              </div>

              {newMarks && !isNaN(parseFloat(newMarks)) && (
                <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
                  <p className="text-sm text-green-800 dark:text-green-200">
                    <strong>Preview:</strong> New CGPA will be <strong>{previewCgpa.toFixed(2)}</strong>
                    <br />
                    <span className="text-xs opacity-75">(calculated as {newMarks} / {CGPA_DIVISOR})</span>
                  </p>
                </div>
              )}

              <Button className="w-full" onClick={handleUpdateMarks}>
                <Save className="w-4 h-4 mr-2" />
                Update Marks
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StaffDashboard;
