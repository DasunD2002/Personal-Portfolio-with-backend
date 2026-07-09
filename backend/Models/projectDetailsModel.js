import mongoose from "mongoose";

const Schema = mongoose.Schema;
const projectDetailsModel = new Schema({
  projectName: {
    type: String,
    required: [true, 'Project name is required'],
    maxlength: [200, 'Max Length for Project name cant be exceed 200 characters']
  },
  imageUrl: {
    type: String,
    required: [true, 'Project Image is required']
  },
  skills: {
    type: [String],
    required: [true, 'Skills are required'],
    validate: {
      validator: (arr) => arr.length > 0,
      message: 'At least one skill is required'
    }
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
  },
  repositoryLink: {
    type: String,
    required: [true, 'Repository Link is required']
  },
  videoLink: {
    type: String,
    required: false,
    default: 'No videos uploaded for this Project'
  },
  projectType: {
    type: String,
    projectT: {
      values: ['Group Project', 'Individual Project']
    },
    default: 'Group Project'
  },
  deployLink: {
    type: String,
    required: false,
    default: 'No Deploy Link for This Project'
  },
  projectStartDate: {
    type: Date,
    required: [true, 'Project Start Date is required']
  },
  projectEndDate: {
    type: Date,
    required: [true, 'Project End Date is required']
  }
}, { timestamps: true });

export default mongoose.model("projectDetails", projectDetailsModel);