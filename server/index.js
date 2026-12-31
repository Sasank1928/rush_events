import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import { BookingModel } from './models/Booking.js';
import { ContactModel } from './models/Contact.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'data', 'store.json');
const PORT = Number(process.env.PORT) || 5000;
const BUSINESS_EMAIL = process.env.BUSINESS_EMAIL || 'rushevents126@gmail.com';

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
  })
);
app.use(express.json({ limit: '1mb' }));

let useMongo = false;

async function initDatabase() {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 4000 });
      useMongo = true;
      console.log('Connected to MongoDB for persistent booking storage.');
      return;
    } catch (err) {
      console.warn('MongoDB unavailable, falling back to local JSON storage:', err.message);
    }
  }
  await ensureStoreFile();
  console.log('Using local JSON file persistence at server/data/store.json');
}

async function ensureStoreFile() {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify({ bookings: [], contacts: [] }, null, 2), 'utf-8');
  }
}

async function readStore() {
  await ensureStoreFile();
  const raw = await fs.readFile(DATA_FILE, 'utf-8');
  const parsed = JSON.parse(raw || '{}');
  return {
    bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
    contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
  };
}

async function writeStore(data) {
  await ensureStoreFile();
  const tmpFile = `${DATA_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(data, null, 2), 'utf-8');
  await fs.rename(tmpFile, DATA_FILE);
}

function generateRef(prefix) {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${datePart}-${rand}`;
}

function sanitize(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidMobile(mobile) {
  const digits = mobile.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

function createMailer() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

async function sendNotificationEmail(subject, html) {
  const transporter = createMailer();
  if (!transporter) return false;
  try {
    await transporter.sendMail({
      from: `"RUSH Events Website" <${process.env.SMTP_USER}>`,
      to: BUSINESS_EMAIL,
      subject,
      html,
    });
    return true;
  } catch (err) {
    console.warn('Email notification failed:', err.message);
    return false;
  }
}

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'RUSH Events API',
    storage: useMongo ? 'mongodb' : 'json-file',
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/bookings', async (req, res) => {
  try {
    const payload = req.body || {};
    const customerName = sanitize(payload.customerName);
    const mobileNumber = sanitize(payload.mobileNumber);
    const email = sanitize(payload.email).toLowerCase();
    const eventCategory = sanitize(payload.eventCategory);
    const eventSubcategory = sanitize(payload.eventSubcategory);
    const eventDate = sanitize(payload.eventDate);
    const eventLocation = sanitize(payload.eventLocation);
    const guestCount = String(payload.guestCount ?? '').trim();
    const budget = sanitize(payload.budget);
    const decorationPreferences = sanitize(payload.decorationPreferences);
    const additionalRequirements = sanitize(payload.additionalRequirements);
    const themeSpecificDetails =
      payload.themeSpecificDetails && typeof payload.themeSpecificDetails === 'object'
        ? payload.themeSpecificDetails
        : {};

    const errors = {};
    if (customerName.length < 2) errors.customerName = 'Please enter your full name.';
    if (!isValidMobile(mobileNumber)) errors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
    if (!eventCategory) errors.eventCategory = 'Please select an event category.';
    if (!eventSubcategory) errors.eventSubcategory = 'Please select an event subcategory.';
    if (!eventDate) {
      errors.eventDate = 'Please select a preferred event date.';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selected = new Date(`${eventDate}T23:59:59`);
      if (Number.isNaN(selected.getTime()) || selected < today) {
        errors.eventDate = 'Please select a valid upcoming event date.';
      }
    }
    if (eventLocation.length < 2) errors.eventLocation = 'Please provide the event location or venue.';
    if (!guestCount || Number.isNaN(Number(guestCount)) || Number(guestCount) < 1) {
      errors.guestCount = 'Please enter an expected number of guests.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Please review the highlighted booking fields and try again.',
        errors,
      });
    }

    const referenceId = generateRef('RUSH');
    const record = {
      referenceId,
      customerName,
      mobileNumber,
      email,
      eventCategory,
      eventSubcategory,
      eventDate,
      eventLocation,
      guestCount,
      budget,
      decorationPreferences,
      additionalRequirements,
      themeSpecificDetails,
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    if (useMongo) {
      await BookingModel.create(record);
    } else {
      const store = await readStore();
      store.bookings.unshift(record);
      await writeStore(store);
    }

    const emailSent = await sendNotificationEmail(
      `New Event Booking Enquiry — ${referenceId} (${eventCategory})`,
      `<h2>RUSH Events — New Booking Enquiry</h2>
       <p><strong>Reference:</strong> ${referenceId}</p>
       <p><strong>Name:</strong> ${customerName}</p>
       <p><strong>Mobile:</strong> ${mobileNumber}</p>
       <p><strong>Email:</strong> ${email}</p>
       <p><strong>Category:</strong> ${eventCategory} — ${eventSubcategory}</p>
       <p><strong>Date:</strong> ${eventDate}</p>
       <p><strong>Location:</strong> ${eventLocation}</p>
       <p><strong>Guests:</strong> ${guestCount}</p>
       <p><strong>Budget:</strong> ${budget || 'Not specified'}</p>
       <p><strong>Decor Preferences:</strong> ${decorationPreferences || 'None'}</p>
       <p><strong>Additional Notes:</strong> ${additionalRequirements || 'None'}</p>`
    );

    return res.status(201).json({
      success: true,
      referenceId,
      storage: useMongo ? 'mongodb' : 'local-file',
      emailSent,
      message: 'Your event enquiry has been received by RUSH Events. Our team will contact you shortly.',
      booking: record,
    });
  } catch (err) {
    console.error('Error saving booking:', err);
    return res.status(500).json({
      success: false,
      message: 'Unable to save your booking enquiry right now. Please try again or reach us directly via WhatsApp or phone.',
    });
  }
});

app.get('/api/bookings', async (req, res) => {
  try {
    if (useMongo) {
      const bookings = await BookingModel.find().sort({ createdAt: -1 }).limit(100).lean();
      return res.json({ success: true, count: bookings.length, bookings });
    }
    const store = await readStore();
    return res.json({ success: true, count: store.bookings.length, bookings: store.bookings.slice(0, 100) });
  } catch (err) {
    console.error('Error listing bookings:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve bookings.' });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const payload = req.body || {};
    const name = sanitize(payload.name);
    const phone = sanitize(payload.phone);
    const email = sanitize(payload.email).toLowerCase();
    const subject = sanitize(payload.subject) || 'General Enquiry';
    const message = sanitize(payload.message);

    const errors = {};
    if (name.length < 2) errors.name = 'Please enter your name.';
    if (!isValidMobile(phone)) errors.phone = 'Please enter a valid mobile number.';
    if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
    if (message.length < 10) errors.message = 'Please enter a message (at least 10 characters).';

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields.',
        errors,
      });
    }

    const referenceId = generateRef('MSG');
    const record = {
      referenceId,
      name,
      phone,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    };

    if (useMongo) {
      await ContactModel.create(record);
    } else {
      const store = await readStore();
      store.contacts.unshift(record);
      await writeStore(store);
    }

    const emailSent = await sendNotificationEmail(
      `New Contact Message — ${referenceId}: ${subject}`,
      `<h2>RUSH Events — Contact Form Message</h2>
       <p><strong>Reference:</strong> ${referenceId}</p>
       <p><strong>Name:</strong> ${name}</p>
       <p><strong>Phone:</strong> ${phone}</p>
       <p><strong>Email:</strong> ${email}</p>
       <p><strong>Subject:</strong> ${subject}</p>
       <p><strong>Message:</strong> ${message}</p>`
    );

    return res.status(201).json({
      success: true,
      referenceId,
      emailSent,
      message: 'Thank you for reaching out! Your message has been delivered to RUSH Events.',
    });
  } catch (err) {
    console.error('Error saving contact message:', err);
    return res.status(500).json({
      success: false,
      message: 'Unable to send your message right now. Please contact us via phone, email, or WhatsApp.',
    });
  }
});

// Serve built production frontend when dist exists
const distDir = path.join(__dirname, '..', 'dist');
app.use(express.static(distDir));
app.get('*', async (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  try {
    await fs.access(path.join(distDir, 'index.html'));
    return res.sendFile(path.join(distDir, 'index.html'));
  } catch {
    return next();
  }
});

initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`RUSH Events server running on http://localhost:${PORT}`);
  });
});
