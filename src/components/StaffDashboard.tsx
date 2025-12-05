import { useState } from 'react';
import { Briefcase, ArrowLeft, Edit, Users, Search, X, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStudents } from '@/contexts/StudentContext';
import { Student, SubjectMarks, SUBJECT_NAMES, calculateCGPA, getGrade } from '@/types/student';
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
  const [subjectMarks, setSubjectMarks] = useState<SubjectMarks | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Student[] | null>(null);

  const openEditModal = (student: Student) => {
    setEditingStudent(student);
    setSubjectMarks({ ...student.subjects });
    setShowEditModal(true);
  };

  const handleUpdateMarks = () => {
    if (!editingStudent || !subjectMarks) return;

    // Validate all marks
    for (const [key, value] of Object.entries(subjectMarks)) {
      if (value < 0 || value > 100) {
        toast.error(`Invalid marks for ${SUBJECT_NAMES[key as keyof SubjectMarks]}`);
        return;
      }
    }

    const success = updateStudentMarks(editingStudent.roll, subjectMarks);

    if (success) {
      const newCgpa = calculateCGPA(subjectMarks);
      toast.success(`Marks updated! New CGPA: ${newCgpa.toFixed(2)}`);
      setShowEditModal(false);
      setEditingStudent(null);
      setSubjectMarks(null);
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

  // Calculate average marks for display
  const getAvgMarks = (subjects: SubjectMarks) => {
    const values = Object.values(subjects);
    return (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1);
  };

  // Preview CGPA calculation
  const previewCgpa = subjectMarks ? calculateCGPA(subjectMarks) : 0;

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
            <strong>Note:</strong> You can edit student marks for 6 subjects. CGPA is automatically calculated using the grade point system (90+: 10, 80-89: 9, 70-79: 8, 60-69: 7, 50-59: 6, 45-49: 5, 40-44: 4, &lt;40: 0).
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
                  <th className="text-left p-4 font-semibold text-foreground">Avg Marks</th>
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
                      <td className="p-4 text-foreground">{getAvgMarks(student.subjects)}</td>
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
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display">Edit Marks</DialogTitle>
          </DialogHeader>
          {editingStudent && subjectMarks && (
            <div className="space-y-4 mt-4">
              <div className="bg-muted rounded-xl p-4">
                <p className="text-sm text-muted-foreground">Student</p>
                <p className="font-semibold text-foreground">{editingStudent.name}</p>
                <p className="text-sm text-muted-foreground">Roll: {editingStudent.roll} • Dept: {editingStudent.dept}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-foreground mb-3">Subject Marks (0-100)</p>
                <div className="grid grid-cols-2 gap-3">
                  {(Object.keys(SUBJECT_NAMES) as (keyof SubjectMarks)[]).map((key) => (
                    <div key={key}>
                      <label className="text-xs text-muted-foreground flex justify-between">
                        <span>{SUBJECT_NAMES[key]}</span>
                        <span className="font-medium">Grade: {getGrade(subjectMarks[key])}</span>
                      </label>
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        value={subjectMarks[key]}
                        onChange={(e) => setSubjectMarks({ ...subjectMarks, [key]: parseFloat(e.target.value) || 0 })}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
                <p className="text-sm text-green-800 dark:text-green-200">
                  <strong>Preview:</strong> New CGPA will be <strong>{previewCgpa.toFixed(2)}</strong>
                  <br />
                  <span className="text-xs opacity-75">(Average of grade points for all 6 subjects)</span>
                </p>
              </div>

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
