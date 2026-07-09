import mongoose from 'mongoose';

const schema = mongoose.Schema;
const skillModelSchema = new schema({
  skillName: {
    type: String,
    required: [true, 'Skill Name is required']
  },
  iconOrImage: {
    type: String,
    required: [true, 'Image is required']
  },
  familiarity: {
    type: Number,
    required: false,
    min: [0, 'Minimum Number for Familiarity should be 0'],
    max: [100, 'Maximum Number for Familiarity should be 100'],
    default: 25
  }
}, { timestamps: true });

export default mongoose.model("skills", skillModelSchema);