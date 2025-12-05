export interface SubjectMarks {
  math: number;
  physics: number;
  chemistry: number;
  english: number;
  computerScience: number;
  electronics: number;
}

export interface Student {
  roll: number;
  name: string;
  dept: string;
  subjects: SubjectMarks;
  cgpa: number;
  password: string;
}

export const SUBJECT_NAMES: Record<keyof SubjectMarks, string> = {
  math: 'Mathematics',
  physics: 'Physics',
  chemistry: 'Chemistry',
  english: 'English',
  computerScience: 'Computer Science',
  electronics: 'Electronics',
};

// Grade point conversion: marks -> grade points
export const getGradePoint = (marks: number): number => {
  if (marks >= 90) return 10;  // O grade
  if (marks >= 80) return 9;   // A+ grade
  if (marks >= 70) return 8;   // A grade
  if (marks >= 60) return 7;   // B+ grade
  if (marks >= 50) return 6;   // B grade
  if (marks >= 45) return 5;   // C grade
  if (marks >= 40) return 4;   // P grade
  return 0;                     // F grade
};

export const getGrade = (marks: number): string => {
  if (marks >= 90) return 'O';
  if (marks >= 80) return 'A+';
  if (marks >= 70) return 'A';
  if (marks >= 60) return 'B+';
  if (marks >= 50) return 'B';
  if (marks >= 45) return 'C';
  if (marks >= 40) return 'P';
  return 'F';
};

export const calculateCGPA = (subjects: SubjectMarks): number => {
  const gradePoints = Object.values(subjects).map(getGradePoint);
  const total = gradePoints.reduce((sum, gp) => sum + gp, 0);
  return Number((total / gradePoints.length).toFixed(2));
};

export const getDefaultSubjects = (): SubjectMarks => ({
  math: 0,
  physics: 0,
  chemistry: 0,
  english: 0,
  computerScience: 0,
  electronics: 0,
});
