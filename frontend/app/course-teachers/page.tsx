"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { GraduationCap } from "lucide-react";
import { Course } from "../types";
import { getCoursesWithTeachers } from "../lib/api";

export default function CourseTeachersPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getCoursesWithTeachers();
        setCourses(response.data);
      } catch (error) {
        toast.error("Failed to fetch courses");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Courses with Teachers
        </h1>
        <p className="text-slate-600 mt-1">
          View all courses and their assigned faculty
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course._id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{course.name}</CardTitle>
                <Badge variant="outline">{course.courseCode}</Badge>
              </div>
              <CardDescription>{course.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <h4 className="text-sm font-semibold text-slate-900 mb-2 flex items-center">
                <GraduationCap className="w-4 h-4 mr-1" />
                Assigned Teachers ({course.teachers.length})
              </h4>
              <div className="space-y-2">
                {course.teachers.length === 0 ? (
                  <p className="text-sm text-slate-500 italic">
                    No teachers assigned
                  </p>
                ) : (
                  course.teachers.map((teacher) => (
                    <div
                      key={teacher._id}
                      className="bg-slate-50 p-2 rounded text-sm"
                    >
                      <p className="font-medium">
                        {teacher.firstName} {teacher.lastName}
                      </p>
                      <p className="text-slate-500 text-xs">{teacher.email}</p>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
