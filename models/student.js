import mongoose from 'mongoose';

const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  fee: {
    type: mongoose.Decimal128,
    required: true
  }

});

const StudentModel = mongoose.model('student', StudentSchema);
export default StudentModel