import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
  {
    referenceId: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    subject: { type: String, default: 'General Enquiry', trim: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export const ContactModel = mongoose.models.Contact || mongoose.model('Contact', contactSchema);
