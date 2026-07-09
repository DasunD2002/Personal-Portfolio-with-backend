import mongoose, { mongo } from "mongoose";

const schema = mongoose.Schema;
const generalSchema = new schema({
  name: {
    required: [true, 'Name is Required'],
    type: String
  },
  about: {
    type: String,
    maxlength: [750, 'Maximum character length should be 750']
  },
  title: {
    type: String,
    required: [true, 'Title is Required']
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  numOfProjects: {
    type: Number,
    required: [true, 'Number of Projects are required']
  },
  cGpa: {
    type: Number,
    required: [true, 'CGPA is required']
  }

}, { timestamps: true });

export default mongoose.model("generalDetails", generalSchema);