import mongoose from "mongoose";

const Schema = mongoose.Schema;
const educationModelSchema = new Schema({
  instituteName: {
    required: [true, 'Institute / School is Required'],
    type: String
  },
  instituteLogo: {
    type: String,
    required: true
  },
  startDate: {
    type: Date,
    required: [true, 'Education Start Date is required'],
  },
  endDate: {
    type: Date,
    required: [true, ' End Date is required'],
  },
  educationType: {
    type: String,
    required: [true, 'Education Type is required']
  }
}, { timestamps: true });

export default mongoose.model("education", educationModelSchema);
