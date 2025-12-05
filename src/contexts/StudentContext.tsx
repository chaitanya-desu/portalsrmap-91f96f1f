import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Student, SubjectMarks, calculateCGPA, getDefaultSubjects } from '@/types/student';

interface StudentContextType {
  students: Student[];
  addStudent: (student: Omit<Student, 'cgpa'> & { cgpa?: number }) => boolean;
  updateStudent: (roll: number, updates: Partial<Student>) => boolean;
  updateStudentMarks: (roll: number, subjects: SubjectMarks) => boolean;
  deleteStudent: (roll: number) => boolean;
  getStudentByRoll: (roll: number) => Student | undefined;
  validateStudentLogin: (roll: number, password: string) => Student | null;
  searchStudents: (criteria: SearchCriteria) => Student[];
}

interface SearchCriteria {
  type: 'roll' | 'name' | 'dept' | 'cgpa';
  query?: string;
  exactValue?: number;
  minValue?: number;
  maxValue?: number;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

const STORAGE_KEY = 'srms_students_v2';

// Sample data with subject marks
const initialStudents: Student[] = [
  { 
    roll: 101, 
    name: 'Rahul Kumar', 
    dept: 'CSE', 
    subjects: { math: 85, physics: 78, chemistry: 72, english: 88, computerScience: 92, electronics: 80 },
    cgpa: 8.33,
    password: 'pass101' 
  },
  { 
    roll: 102, 
    name: 'Priya Sharma', 
    dept: 'EEE', 
    subjects: { math: 78, physics: 82, chemistry: 75, english: 70, computerScience: 68, electronics: 85 },
    cgpa: 7.67,
    password: 'pass102' 
  },
  { 
    roll: 103, 
    name: 'Amit Singh', 
    dept: 'MECH', 
    subjects: { math: 65, physics: 70, chemistry: 68, english: 72, computerScience: 60, electronics: 75 },
    cgpa: 7.0,
    password: 'pass103' 
  },
  { 
    roll: 104, 
    name: 'Sneha Patel', 
    dept: 'CSE', 
    subjects: { math: 95, physics: 92, chemistry: 88, english: 90, computerScience: 98, electronics: 85 },
    cgpa: 9.5,
    password: 'pass104' 
  },
  { 
    roll: 105, 
    name: 'Vikram Reddy', 
    dept: 'CIVIL', 
    subjects: { math: 58, physics: 62, chemistry: 55, english: 68, computerScience: 50, electronics: 60 },
    cgpa: 6.17,
    password: 'pass105' 
  },
];

export const StudentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialStudents;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const addStudent = (studentData: Omit<Student, 'cgpa'> & { cgpa?: number }): boolean => {
    if (students.some(s => s.roll === studentData.roll)) {
      return false;
    }
    
    const subjects = studentData.subjects || getDefaultSubjects();
    const newStudent: Student = {
      ...studentData,
      subjects,
      cgpa: studentData.cgpa ?? calculateCGPA(subjects),
    };
    
    setStudents(prev => [...prev, newStudent]);
    return true;
  };

  const updateStudent = (roll: number, updates: Partial<Student>): boolean => {
    const index = students.findIndex(s => s.roll === roll);
    if (index === -1) return false;

    setStudents(prev => prev.map(s => {
      if (s.roll === roll) {
        const updated = { ...s, ...updates };
        if (updates.subjects !== undefined && updates.cgpa === undefined) {
          updated.cgpa = calculateCGPA(updates.subjects);
        }
        return updated;
      }
      return s;
    }));
    return true;
  };

  const deleteStudent = (roll: number): boolean => {
    const exists = students.some(s => s.roll === roll);
    if (!exists) return false;
    
    setStudents(prev => prev.filter(s => s.roll !== roll));
    return true;
  };

  const getStudentByRoll = (roll: number): Student | undefined => {
    return students.find(s => s.roll === roll);
  };

  const validateStudentLogin = (roll: number, password: string): Student | null => {
    const student = students.find(s => s.roll === roll && s.password === password);
    return student || null;
  };

  const updateStudentMarks = (roll: number, subjects: SubjectMarks): boolean => {
    const index = students.findIndex(s => s.roll === roll);
    if (index === -1) return false;

    setStudents(prev => prev.map(s => {
      if (s.roll === roll) {
        return { ...s, subjects, cgpa: calculateCGPA(subjects) };
      }
      return s;
    }));
    return true;
  };

  const searchStudents = (criteria: SearchCriteria): Student[] => {
    return students.filter(s => {
      switch (criteria.type) {
        case 'roll':
          return s.roll === criteria.exactValue;
        case 'name':
          return s.name.toLowerCase().includes((criteria.query || '').toLowerCase());
        case 'dept':
          return s.dept.toLowerCase().includes((criteria.query || '').toLowerCase());
        case 'cgpa':
          if (criteria.exactValue !== undefined) return s.cgpa === criteria.exactValue;
          return s.cgpa >= (criteria.minValue || 0) && s.cgpa <= (criteria.maxValue || 10);
        default:
          return true;
      }
    });
  };

  return (
    <StudentContext.Provider value={{
      students,
      addStudent,
      updateStudent,
      updateStudentMarks,
      deleteStudent,
      getStudentByRoll,
      validateStudentLogin,
      searchStudents,
    }}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudents = () => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudents must be used within a StudentProvider');
  }
  return context;
};
