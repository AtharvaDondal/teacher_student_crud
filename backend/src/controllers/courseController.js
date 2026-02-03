import Course from "../models/Course.js";

export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate("teachers", "firstName lastName email")
      .populate("students", "firstName lastName email studentId");
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createCourse = async (req, res) => {
  try {
    const course = new Course(req.body);
    const savedCourse = await course.save();
    res.status(201).json(savedCourse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })
      .populate("teachers", "firstName lastName email")
      .populate("students", "firstName lastName email studentId");

    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const assignTeachers = async (req, res) => {
  try {
    const { courseId, teacherIds } = req.body;
    const course = await Course.findByIdAndUpdate(
      courseId,
      { $set: { teachers: teacherIds } },
      { new: true },
    ).populate("teachers", "firstName lastName email");

    res.json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const enrollStudents = async (req, res) => {
  try {
    const { courseId, studentIds } = req.body;
    const course = await Course.findByIdAndUpdate(
      courseId,
      { $set: { students: studentIds } },
      { new: true },
    ).populate("students", "firstName lastName email studentId");

    res.json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getCoursesWithTeachers = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate("teachers", "firstName lastName email specialization")
      .select("courseCode name description teachers");
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCoursesWithStudents = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate("students", "firstName lastName email studentId")
      .select("courseCode name description students");
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
