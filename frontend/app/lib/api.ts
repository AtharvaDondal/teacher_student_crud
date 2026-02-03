import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_URL,
});

// Students
export const getStudents = () => api.get("/students");
export const createStudent = (data: any) => api.post("/students", data);
export const updateStudent = (id: string, data: any) =>
  api.put(`/students/${id}`, data);
export const deleteStudent = (id: string) => api.delete(`/students/${id}`);

// Teachers
export const getTeachers = () => api.get("/teachers");
export const createTeacher = (data: any) => api.post("/teachers", data);
export const updateTeacher = (id: string, data: any) =>
  api.put(`/teachers/${id}`, data);
export const deleteTeacher = (id: string) => api.delete(`/teachers/${id}`);

// Courses
export const getCourses = () => api.get("/courses");
export const createCourse = (data: any) => api.post("/courses", data);
export const updateCourse = (id: string, data: any) =>
  api.put(`/courses/${id}`, data);
export const deleteCourse = (id: string) => api.delete(`/courses/${id}`);
export const assignTeachers = (courseId: string, teacherIds: string[]) =>
  api.post("/courses/assign-teachers", { courseId, teacherIds });
export const enrollStudents = (courseId: string, studentIds: string[]) =>
  api.post("/courses/enroll-students", { courseId, studentIds });
export const getCoursesWithTeachers = () => api.get("/courses/with-teachers");
export const getCoursesWithStudents = () => api.get("/courses/with-students");
