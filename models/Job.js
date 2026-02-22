import mongoose from "mongoose";

const CandidateSchema = new mongoose.Schema({
  name: String,
  status: String,
  resume: String
});

const JobSchema = new mongoose.Schema({
  title: String,
  questions: [String],
  answers: [String],
  userId: String,

  candidates: {
    type: [CandidateSchema],
    default: []     // ⭐ VERY IMPORTANT
  }
});

export default mongoose.models.Job ||
  mongoose.model("Job", JobSchema);