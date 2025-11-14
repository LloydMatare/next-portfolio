import mongoose from 'mongoose'

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String },
  technologies: [String],
  category: { type: String, required: true },
  github: String,
  live: String,
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 }
})

const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema)

export default Project