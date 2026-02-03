import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { GraduationCap, Users, BookOpen, UserCircle } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bytelogik Education Management",
  description: "Student-Teacher-Course Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-slate-50">
          <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex items-center">
                  <GraduationCap className="h-8 w-8 text-blue-600 mr-2" />
                  <span className="font-bold text-xl text-slate-900">
                    Bytelogik Edu
                  </span>
                </div>
                <div className="flex space-x-8 items-center">
                  <Link
                    href="/students"
                    className="flex items-center text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    <UserCircle className="w-4 h-4 mr-1" />
                    Students
                  </Link>
                  <Link
                    href="/teachers"
                    className="flex items-center text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    <Users className="w-4 h-4 mr-1" />
                    Teachers
                  </Link>
                  <Link
                    href="/courses"
                    className="flex items-center text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    <BookOpen className="w-4 h-4 mr-1" />
                    Courses
                  </Link>
                </div>
              </div>
            </div>
          </nav>
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
