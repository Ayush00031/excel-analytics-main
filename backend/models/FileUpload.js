import { Schema, model } from "mongoose";

const fileUploadSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  originalFileName: {
    type: String,
    required: true,
  },
  fileSize: {
    type: Number,
    required: true,
  },
  data: [
    {
      type: Schema.Types.Mixed,
    },
  ],
  columns: [String],
  uploadDate: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ["processing", "completed", "failed"],
    default: "processing",
  },
});

export default model("FileUpload", fileUploadSchema);
