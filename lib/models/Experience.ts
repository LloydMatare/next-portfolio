import mongoose from "mongoose";


const ExperienceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  period: { type: String, required: true },
  location: { type: String, required: true },
  description: [String],
  technologies: [String],
  link: String,
  order: { type: Number, default: 0 }
})


const Experience = mongoose.models.Experience || mongoose.model('Experience', ExperienceSchema)

export default Experience