"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Plus, Users, UserCheck } from "lucide-react";

import { toast } from "sonner";
import { Course, Student, Teacher } from "../types";
import {
  assignTeachers,
  createCourse,
  deleteCourse,
  enrollStudents,
  getCourses,
  getStudents,
  getTeachers,
} from "../lib/api";

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedTeachers, setSelectedTeachers] = useState<string[]>([]);
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    courseCode: "",
    name: "",
    description: "",
    credits: 3,
  });

  const fetchData = async () => {
    try {
      const [coursesRes, teachersRes, studentsRes] = await Promise.all([
        getCourses(),
        getTeachers(),
        getStudents(),
      ]);
      setCourses(coursesRes.data);
      setTeachers(teachersRes.data);
      setStudents(studentsRes.data);
    } catch (error) {
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createCourse(formData);
      toast.success("Course created successfully");
      setIsOpen(false);
      setFormData({ courseCode: "", name: "", description: "", credits: 3 });
      fetchData();
    } catch (error) {
      toast.error("Failed to create course");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this course?")) return;
    try {
      await deleteCourse(id);
      toast.success("Course deleted successfully");
      fetchData();
    } catch (error) {
      toast.error("Failed to delete course");
    }
  };

  const openAssignTeachers = (course: Course) => {
    setSelectedCourse(course);
    setSelectedTeachers(course.teachers.map((t) => t._id));
    setIsAssignOpen(true);
  };

  const openEnrollStudents = (course: Course) => {
    setSelectedCourse(course);
    setSelectedStudents(course.students.map((s) => s._id));
    setIsEnrollOpen(true);
  };

  const handleAssignTeachers = async () => {
    if (!selectedCourse) return;
    try {
      await assignTeachers(selectedCourse._id, selectedTeachers);
      toast.success("Teachers assigned successfully");
      setIsAssignOpen(false);
      fetchData();
    } catch (error) {
      toast.error("Failed to assign teachers");
    }
  };

  const handleEnrollStudents = async () => {
    if (!selectedCourse) return;
    try {
      await enrollStudents(selectedCourse._id, selectedStudents);
      toast.success("Students enrolled successfully");
      setIsEnrollOpen(false);
      fetchData();
    } catch (error) {
      toast.error("Failed to enroll students");
    }
  };

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Course Management
          </h1>
          <p className="text-slate-600 mt-1">
            Manage courses, assign teachers, and enroll students
          </p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Course
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Course</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateCourse} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="courseCode">Course Code</Label>
                <Input
                  id="courseCode"
                  value={formData.courseCode}
                  onChange={(e) =>
                    setFormData({ ...formData, courseCode: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Course Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="credits">Credits</Label>
                <Input
                  id="credits"
                  type="number"
                  value={formData.credits}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      credits: parseInt(e.target.value),
                    })
                  }
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Create Course
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden border border-slate-200">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Course Code</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Credits</TableHead>
              <TableHead>Teachers</TableHead>
              <TableHead>Students</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {courses.map((course) => (
              <TableRow key={course._id}>
                <TableCell className="font-medium">
                  {course.courseCode}
                </TableCell>
                <TableCell>{course.name}</TableCell>
                <TableCell>{course.credits}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {course.teachers.map((teacher) => (
                      <Badge key={teacher._id} variant="secondary">
                        {teacher.firstName} {teacher.lastName}
                      </Badge>
                    ))}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openAssignTeachers(course)}
                    >
                      <UserCheck className="w-3 h-3" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-600">
                      {course.students.length} enrolled
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openEnrollStudents(course)}
                    >
                      <Users className="w-3 h-3" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(course._id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Assign Teachers Dialog */}
      <Dialog open={isAssignOpen} onOpenChange={setIsAssignOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Assign Teachers to {selectedCourse?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="max-h-96 overflow-y-auto space-y-2">
              {teachers.map((teacher) => (
                <div
                  key={teacher._id}
                  className="flex items-center space-x-2 p-2 border rounded hover:bg-slate-50"
                >
                  <input
                    type="checkbox"
                    checked={selectedTeachers.includes(teacher._id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedTeachers([...selectedTeachers, teacher._id]);
                      } else {
                        setSelectedTeachers(
                          selectedTeachers.filter((id) => id !== teacher._id),
                        );
                      }
                    }}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="font-medium">
                      {teacher.firstName} {teacher.lastName}
                    </p>
                    <p className="text-sm text-slate-500">
                      {teacher.specialization}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Button onClick={handleAssignTeachers} className="w-full">
              Save Assignments
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Enroll Students Dialog */}
      <Dialog open={isEnrollOpen} onOpenChange={setIsEnrollOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Enroll Students in {selectedCourse?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="max-h-96 overflow-y-auto space-y-2">
              {students.map((student) => (
                <div
                  key={student._id}
                  className="flex items-center space-x-2 p-2 border rounded hover:bg-slate-50"
                >
                  <input
                    type="checkbox"
                    checked={selectedStudents.includes(student._id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedStudents([...selectedStudents, student._id]);
                      } else {
                        setSelectedStudents(
                          selectedStudents.filter((id) => id !== student._id),
                        );
                      }
                    }}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="font-medium">
                      {student.firstName} {student.lastName}
                    </p>
                    <p className="text-sm text-slate-500">
                      {student.studentId} • {student.email}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Button onClick={handleEnrollStudents} className="w-full">
              Save Enrollments
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
