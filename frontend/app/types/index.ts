export interface Student {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
  enrollmentDate: string;
}

export interface Teacher {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  employeeId: string;
  specialization: string;
}

export interface Course {
  _id: string;
  courseCode: string;
  name: string;
  description: string;
  credits: number;
  teachers: Teacher[];
  students: Student[];
}
