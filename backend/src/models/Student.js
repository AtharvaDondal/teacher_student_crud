import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  firstName: { 
    type: String, 
    required: true 
  },
  lastName: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  studentId: { 
    type: String, 
    required: true, 
    unique: true 
  },
  enrollmentDate: { 
    type: Date, 
    default: Date.now 
  }
}, { 
  timestamps: true 
});

// THIS MUST BE DEFAULT EXPORT - not named export
const Student = mongoose.model('Student', studentSchema);
export default Student;