import express from "express";
import {
  getAllCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  assignTeachers,
  enrollStudents,
  getCoursesWithTeachers,
  getCoursesWithStudents,
} from "../controllers/courseController.js";

const router = express.Router();

router.get("/", getAllCourses);
router.post("/", createCourse);
router.put("/:id", updateCourse);
router.delete("/:id", deleteCourse);
router.post("/assign-teachers", assignTeachers);
router.post("/enroll-students", enrollStudents);
router.get("/with-teachers", getCoursesWithTeachers);
router.get("/with-students", getCoursesWithStudents);

export default router;
