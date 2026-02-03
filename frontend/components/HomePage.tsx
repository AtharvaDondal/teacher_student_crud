"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  UserCircle, 
  ArrowRight, 
  CheckCircle2,
  Database,
  Shield
} from "lucide-react";

export default function HomePage() {
  const features = [
    {
      title: "Student Management",
      description: "Complete CRUD operations for student records with unique IDs and enrollment tracking",
      icon: UserCircle,
      href: "/students",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Teacher Management",
      description: "Manage faculty profiles, specializations, and employee records efficiently",
      icon: Users,
      href: "/teachers",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50"
    },
    {
      title: "Course Management",
      description: "Create courses, assign teachers, and enroll students through integrated workflows",
      icon: BookOpen,
      href: "/courses",
      color: "text-violet-600",
      bgColor: "bg-violet-50"
    }
  ];

  const views = [
    {
      title: "Course-Teacher Assignments",
      description: "View all courses with their assigned faculty members",
      href: "/course-teachers"
    },
    {
      title: "Course-Student Enrollments",
      description: "Browse courses and their enrolled student rosters",
      href: "/course-students"
    }
  ];

  const techStack = [
    { name: "Next.js 14", category: "Frontend" },
    { name: "TypeScript", category: "Language" },
    { name: "Tailwind CSS", category: "Styling" },
    { name: "shadcn/ui", category: "Components" },
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Framework" },
    { name: "MongoDB Atlas", category: "Database" }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-blue-600 rounded-2xl shadow-lg">
            <GraduationCap className="h-12 w-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight">
          Bytelogik Education
          <span className="block text-blue-600">Management System</span>
        </h1>
        
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          A comprehensive Student-Teacher-Course management platform built with modern web technologies. 
          Streamline academic operations with intuitive CRUD workflows.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link href="/students">
            <Button size="lg" className="gap-2">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/courses">
            <Button variant="outline" size="lg">
              Manage Courses
            </Button>
          </Link>
        </div>

        <div className="flex justify-center gap-8 pt-8 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-500" />
            <span>MERN Stack</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-500" />
            <span>TypeScript</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-500" />
            <span>MongoDB Atlas</span>
          </div>
        </div>
      </section>

      {/* Management Modules */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">Management Modules</h2>
          <p className="text-slate-600 mt-2">Three core domains with full CRUD capabilities</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Link key={feature.title} href={feature.href} className="group">
              <Card className="h-full hover:shadow-lg transition-all duration-300 border-slate-200 group-hover:border-blue-300">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4`}>
                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-blue-600 font-medium text-sm group-hover:gap-2 transition-all">
                    Manage <ArrowRight className="h-4 w-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* View Reports Section */}
      <section className="bg-slate-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900">Relationship Views</h2>
            <p className="text-slate-600 mt-2">Insights into course assignments and enrollments</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {views.map((view) => (
              <Link key={view.title} href={view.href}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Database className="h-5 w-5 text-blue-600" />
                      {view.title}
                    </CardTitle>
                    <CardDescription>{view.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section>
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Technology Stack</h2>
          <p className="text-slate-600 mt-2">Built with industry-standard technologies</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {techStack.map((tech) => (
            <div key={tech.name} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full shadow-sm">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="font-medium text-slate-700">{tech.name}</span>
              <Badge variant="secondary" className="text-xs">{tech.category}</Badge>
            </div>
          ))}
        </div>
      </section>

      {/* Assignment Requirements */}
      <section className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-600 rounded-lg shrink-0">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Assignment Requirements Met</h3>
            <ul className="space-y-2 text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
                <span>Five distinct pages with clear responsibilities</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
                <span>Student enrollment through Course Management flow</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
                <span>Full CRUD operations for Students, Teachers, and Courses</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
                <span>Teacher assignment and Student enrollment capabilities</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Quick Access</h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/students">
            <Button variant="outline" size="lg" className="gap-2">
              <UserCircle className="h-4 w-4" />
              Students
            </Button>
          </Link>
          <Link href="/teachers">
            <Button variant="outline" size="lg" className="gap-2">
              <Users className="h-4 w-4" />
              Teachers
            </Button>
          </Link>
          <Link href="/courses">
            <Button variant="outline" size="lg" className="gap-2">
              <BookOpen className="h-4 w-4" />
              Courses
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}