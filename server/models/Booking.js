import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    referenceId: { type: String, required: true, unique: true },
    customerName: { type: String, required: true, trim: true },
    mobileNumber: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    eventCategory: { type: String, required: true, trim: true },
    eventSubcategory: { type: String, required: true, trim: true },
    eventDate: { type: String, required: true },
    eventLocation: { type: String, required: true, trim: true },
    guestCount: { type: String, required: true },
    budget: { type: String, default: '' },
    decorationPreferences: { type: String, default: '' },
    additionalRequirements: { type: String, default: '' },
    themeSpecificDetails: { type: mongoose.Schema.Types.Mixed, default: {} },
    status: { type: String, default: 'new' },
  },
  { timestamps: true }
);

export const BookingModel = mongoose.models.Booking || mongoose.model('Booking', bookingSchema);
