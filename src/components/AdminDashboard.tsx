import { useState } from 'react';
import { Shield, ArrowLeft, Plus, Users, Search, Edit, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStudents } from '@/contexts/StudentContext';
import { Student, SubjectMarks, SUBJECT_NAMES, calculateCGPA, getDefaultSubjects } from '@/types/student';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface AdminDashboardProps {
  onLogout: () => void;
}

const AdminDashboard = ({ onLogout }: AdminDashboardProps) => {
  const { students, addStudent, updateStudent, deleteStudent, searchStudents } = useStudents();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [searchResults, setSearchResults] = useState<Student[] | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    roll: '',
    name: '',
    dept: '',
    password: '',
  });
  const [subjectMarks, setSubjectMarks] = useState<SubjectMarks>(getDefaultSubjects());

  // Search states
  const [searchType, setSearchType] = useState<'roll' | 'name' | 'dept' | 'cgpa'>('name');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMin, setSearchMin] = useState('');
  const [searchMax, setSearchMax] = useState('');

  const resetForm = () => {
    setFormData({ roll: '', name: '', dept: '', password: '' });
    setSubjectMarks(getDefaultSubjects());
  };

  const handleAdd = () => {
    const roll = parseInt(formData.roll);

    if (!roll || roll <= 0) {
      toast.error('Please enter a valid roll number');
      return;
    }
    if (!formData.name.trim()) {
      toast.error('Please enter a name');
      return;
    }
    if (!formData.dept.trim()) {
      toast.error('Please enter a department');
      return;
    }

    // Validate all subject marks
    for (const [key, value] of Object.entries(subjectMarks)) {
      if (value < 0 || value > 100) {
        toast.error(`Invalid marks for ${SUBJECT_NAMES[key as keyof SubjectMarks]}`);
        return;
      }
    }

    const success = addStudent({
      roll,
      name: formData.name.trim(),
      dept: formData.dept.trim().toUpperCase(),
      subjects: subjectMarks,
      password: formData.password.trim() || `pass${roll}`,
    });

    if (success) {
      toast.success('Student added successfully!');
      setShowAddModal(false);
      resetForm();
    } else {
      toast.error(`Roll number ${roll} already exists`);
    }
  };

  const handleEdit = () => {
    if (!editingStudent) return;

    const updates: Partial<Student> = {};
    if (formData.name.trim()) updates.name = formData.name.trim();
    if (formData.dept.trim()) updates.dept = formData.dept.trim().toUpperCase();
    updates.subjects = subjectMarks;
    updates.cgpa = calculateCGPA(subjectMarks);

    const success = updateStudent(editingStudent.roll, updates);

    if (success) {
      toast.success('Student updated successfully!');
      setShowEditModal(false);
      setEditingStudent(null);
      resetForm();
    } else {
      toast.error('Failed to update student');
    }
  };

  const handleDelete = (roll: number) => {
    if (confirm(`Are you sure you want to delete student with roll number ${roll}?`)) {
      const success = deleteStudent(roll);
      if (success) {
        toast.success('Student deleted successfully!');
      } else {
        toast.error('Failed to delete student');
      }
    }
  };

  const openEditModal = (student: Student) => {
    setEditingStudent(student);
    setFormData({
      roll: student.roll.toString(),
      name: student.name,
      dept: student.dept,
      password: student.password,
    });
    setSubjectMarks(student.subjects);
    setShowEditModal(true);
  };

  const handleSearch = () => {
    let results: Student[];

    if (searchType === 'roll') {
      results = searchStudents({ type: 'roll', exactValue: parseInt(searchQuery) });
    } else if (searchType === 'name') {
      results = searchStudents({ type: 'name', query: searchQuery });
    } else if (searchType === 'dept') {
      results = searchStudents({ type: 'dept', query: searchQuery });
    } else if (searchType === 'cgpa') {
      if (searchMin && searchMax) {
        results = searchStudents({
          type: 'cgpa',
          minValue: parseFloat(searchMin),
          maxValue: parseFloat(searchMax),
        });
      } else if (searchQuery) {
        results = searchStudents({ type: 'cgpa', exactValue: parseFloat(searchQuery) });
      } else {
        toast.error('Please enter search criteria');
        return;
      }
    } else {
      results = [];
    }

    setSearchResults(results);
    if (results.length === 0) {
      toast.info('No students found matching criteria');
    }
  };

  const displayedStudents = searchResults ?? students;

  // Calculate average marks for display
  const getAvgMarks = (subjects: SubjectMarks) => {
    const values = Object.values(subjects);
    return (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-hero py-6 px-4 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl gradient-secondary flex items-center justify-center shadow-card">
              <Shield className="w-6 h-6 text-secondary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-primary-foreground">
                Admin Dashboard
              </h1>
              <p className="text-primary-foreground/70 text-sm">
                {students.length} student{students.length !== 1 ? 's' : ''} registered
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
            onClick={onLogout}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      {/* Action Bar */}
      <div className="max-w-6xl mx-auto p-4">
        <div className="flex flex-wrap gap-3 mb-6">
          <Button onClick={() => { resetForm(); setShowAddModal(true); }}>
            <Plus className="w-4 h-4" />
            Add Student
          </Button>
          <Button variant="secondary" onClick={() => { setSearchQuery(''); setSearchMin(''); setSearchMax(''); setShowSearchModal(true); }}>
            <Search className="w-4 h-4" />
            Search
          </Button>
          {searchResults && (
            <Button variant="outline" onClick={() => setSearchResults(null)}>
              <X className="w-4 h-4" />
              Clear Search
            </Button>
          )}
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
                  <th className="text-center p-4 font-semibold text-foreground">Actions</th>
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
                        <div className="flex justify-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEditModal(student)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => handleDelete(student.roll)}
                          >
                            <Trash2 className="w-4 h-4" />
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

      {/* Add Student Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display">Add New Student</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="number"
                placeholder="Roll Number"
                value={formData.roll}
                onChange={(e) => setFormData({ ...formData, roll: e.target.value })}
              />
              <Input
                placeholder="Department (e.g., CSE)"
                value={formData.dept}
                onChange={(e) => setFormData({ ...formData, dept: e.target.value })}
              />
            </div>
            <Input
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <Input
              type="text"
              placeholder="Password (default: pass{roll})"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
            
            <div className="border-t pt-4">
              <p className="text-sm font-medium text-foreground mb-3">Subject Marks (0-100)</p>
              <div className="grid grid-cols-2 gap-3">
                {(Object.keys(SUBJECT_NAMES) as (keyof SubjectMarks)[]).map((key) => (
                  <div key={key}>
                    <label className="text-xs text-muted-foreground">{SUBJECT_NAMES[key]}</label>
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
              <p className="text-xs text-muted-foreground mt-2">
                CGPA Preview: {calculateCGPA(subjectMarks).toFixed(2)} (Grade Point Average)
              </p>
            </div>
            
            <Button className="w-full" onClick={handleAdd}>
              Add Student
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Student Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display">Edit Student (Roll: {editingStudent?.roll})</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <Input
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <Input
              placeholder="Department"
              value={formData.dept}
              onChange={(e) => setFormData({ ...formData, dept: e.target.value })}
            />
            
            <div className="border-t pt-4">
              <p className="text-sm font-medium text-foreground mb-3">Subject Marks (0-100)</p>
              <div className="grid grid-cols-2 gap-3">
                {(Object.keys(SUBJECT_NAMES) as (keyof SubjectMarks)[]).map((key) => (
                  <div key={key}>
                    <label className="text-xs text-muted-foreground">{SUBJECT_NAMES[key]}</label>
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
              <p className="text-xs text-muted-foreground mt-2">
                CGPA Preview: {calculateCGPA(subjectMarks).toFixed(2)} (Grade Point Average)
              </p>
            </div>
            
            <Button className="w-full" onClick={handleEdit}>
              Update Student
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Search Modal */}
      <Dialog open={showSearchModal} onOpenChange={setShowSearchModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Search Students</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <Select value={searchType} onValueChange={(v: typeof searchType) => setSearchType(v)}>
              <SelectTrigger>
                <SelectValue placeholder="Search by..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="roll">Roll Number</SelectItem>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="dept">Department</SelectItem>
                <SelectItem value="cgpa">CGPA</SelectItem>
              </SelectContent>
            </Select>

            {searchType === 'cgpa' ? (
              <>
                <Input
                  type="number"
                  placeholder="Exact value (or leave empty for range)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={searchMin}
                    onChange={(e) => setSearchMin(e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder="Max"
                    value={searchMax}
                    onChange={(e) => setSearchMax(e.target.value)}
                  />
                </div>
              </>
            ) : (
              <Input
                type={searchType === 'roll' ? 'number' : 'text'}
                placeholder={`Enter ${searchType}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            )}

            <Button className="w-full" onClick={() => { handleSearch(); setShowSearchModal(false); }}>
              Search
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;
