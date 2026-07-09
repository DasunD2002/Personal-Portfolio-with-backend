import mongoose from "mongoose";

const schema = mongoose.Schema;
const CertificateModelSchema = new schema({
  certificateImage: {
    type: String,
    required: [true, 'Certificate Image is required']
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  }
}, { timestamps: true });

export default mongoose.model("certificates", CertificateModelSchema);