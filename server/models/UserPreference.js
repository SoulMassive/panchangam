import mongoose from 'mongoose';

const UserPreferenceSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true, // Typically matches an IP address, cookies, or logged in user ID
    index: true
  },
  defaultCity: {
    id: { type: String, default: "delhi" },
    name: { type: String, default: "New Delhi" },
    hindiName: { type: String, default: "नई दिल्ली" },
    lat: { type: Number, default: 28.6139 },
    lng: { type: Number, default: 77.2090 },
    timezone: { type: String, default: "Asia/Kolkata" },
    country: { type: String, default: "India" }
  },
  language: {
    type: String,
    enum: ['en', 'hi'],
    default: 'en'
  },
  calendarSystem: {
    type: String,
    enum: ['amanta', 'purnimanta'],
    default: 'purnimanta'
  },
  timeFormat: {
    type: String,
    enum: ['12h', '24h'],
    default: '12h'
  },
  theme: {
    type: String,
    enum: ['light', 'dark', 'classic'],
    default: 'light'
  }
}, {
  timestamps: true
});

export default mongoose.model('UserPreference', UserPreferenceSchema);
