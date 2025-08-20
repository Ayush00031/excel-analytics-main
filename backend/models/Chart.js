import { Schema, model } from "mongoose";

const chartSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  fileId: {
    type: Schema.Types.ObjectId,
    ref: "FileUpload",
    required: true,
  },
  chartName: {
    type: String,
    required: true,
    trim: true,
  },
  chartType: {
    type: String,
    enum: [
      // 2D Chart types
      "bar",
      "line",
      "pie",
      "scatter",
      "column",
      // 3D Chart types
      "bar3d",
      "line3d",
      "pie3d",
      "scatter3d",
      "surface3d",
      "column3d",
    ],
    required: true,
  },
  xAxis: {
    type: String,
    required: true,
  },
  yAxis: {
    type: String,
    required: true,
  },
  zAxis: {
    type: String,
    required: false, // Optional for 3D charts
    default: null,
  },
  chartData: {
    type: Schema.Types.Mixed,
    required: true,
  },
  createdDate: {
    type: Date,
    default: Date.now,
  },
  updatedDate: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedDate field before saving
chartSchema.pre("save", function (next) {
  this.updatedDate = new Date();
  next();
});

// Add index for better query performance
chartSchema.index({ userId: 1, createdDate: -1 });
chartSchema.index({ userId: 1, chartType: 1 });

export default model("Chart", chartSchema);
