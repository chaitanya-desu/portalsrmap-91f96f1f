import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Student, calculateCGPA } from '@/types/student';

interface StudentContextType {
  students: Student[];
  addStudent: (student: Omit<Student, 'cgpa'> & { cgpa?: number }) => boolean;
  updateStudent: (roll: number, updates: Partial<Student>) => boolean;
  updateStudentMarks: (roll: number, marks: number) => boolean;
  deleteStudent: (roll: number) => boolean;
  getStudentByRoll: (roll: number) => Student | undefined;
  validateStudentLogin: (roll: number, password: string) => Student | null;
  searchStudents: (criteria: SearchCriteria) => Student[];
}

interface SearchCriteria {
  type: 'roll' | 'name' | 'dept' | 'marks' | 'cgpa';
  query?: string;
  exactValue?: number;
  minValue?: number;
  maxValue?: number;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

const STORAGE_KEY = 'srms_students';

// Sample data with passwords
const initialStudents: Student[] = [
  { roll: 101, name: 'Rahul Kumar', dept: 'CSE', marks: 85.5, cgpa: 9.0, password: 'pass101' },
  { roll: 102, name: 'Priya Sharma', dept: 'EEE', marks: 78.0, cgpa: 8.21, password: 'pass102' },
  { roll: 103, name: 'Amit Singh', dept: 'MECH', marks: 72.5, cgpa: 7.63, password: 'pass103' },
  { roll: 104, name: 'Sneha Patel', dept: 'CSE', marks: 91.0, cgpa: 9.58, password: 'pass104' },
  { roll: 105, name: 'Vikram Reddy', dept: 'CIVIL', marks: 68.0, cgpa: 7.16, password: 'pass105' },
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
    
    const newStudent: Student = {
      ...studentData,
      cgpa: studentData.cgpa ?? calculateCGPA(studentData.marks),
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
        // Recalculate CGPA if marks changed and cgpa not explicitly set
        if (updates.marks !== undefined && updates.cgpa === undefined) {
          updated.cgpa = calculateCGPA(updates.marks);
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

  const updateStudentMarks = (roll: number, marks: number): boolean => {
    const index = students.findIndex(s => s.roll === roll);
    if (index === -1) return false;

    setStudents(prev => prev.map(s => {
      if (s.roll === roll) {
        return { ...s, marks, cgpa: calculateCGPA(marks) };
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
        case 'marks':
          if (criteria.exactValue !== undefined) return s.marks === criteria.exactValue;
          return s.marks >= (criteria.minValue || 0) && s.marks <= (criteria.maxValue || 100);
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
