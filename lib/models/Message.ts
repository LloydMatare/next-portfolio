import mongoose from 'mongoose'

const MessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
})

// Create the model from the schema
const Message = mongoose.models.Message || mongoose.model('Message', MessageSchema)

export default Message
