export interface Student {
  roll: number;
  name: string;
  dept: string;
  marks: number;
  cgpa: number;
  password: string;
}

export const CGPA_DIVISOR = 9.5;

export const calculateCGPA = (marks: number): number => {
  return Number((marks / CGPA_DIVISOR).toFixed(2));
};
