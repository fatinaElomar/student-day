const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

// Middleware
app.use(cors());
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ limit: '25mb', extended: true }));

// Serve static assets (HTML, CSS, JS, images)
app.use(express.static(path.join(__dirname)));

// Student Schema & Model
const studentSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    studentCode: { type: String, default: '' },
    gradeLevel: { type: String, default: '' },
    avatarColor: { type: String, default: 'indigo' },
    avatarUrl: { type: String, default: '' },
    notes: { type: String, default: '' },
    records: { type: mongoose.Schema.Types.Mixed, default: {} },
    behaviorActions: { type: [mongoose.Schema.Types.Mixed], default: [] }
  },
  {
    timestamps: true,
    minimize: false
  }
);

const Student = mongoose.model('Student', studentSchema);

// FEKRA Academy Registration Schema & Model
const registrationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    studentName: { type: String, required: true },
    age: { type: Number, required: true },
    educationLevel: { type: String, required: true },
    program: { type: String, required: true },
    parentContact: { type: String, default: '' },
    preferredSchedule: { type: String, required: true },
    notes: { type: String, default: '' },
    lang: { type: String, default: 'en' }
  },
  { timestamps: true }
);

const Registration = mongoose.model('Registration', registrationSchema);

// FEKRA Newsletter Schema & Model
const newsletterSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    lang: { type: String, default: 'en' }
  },
  { timestamps: true }
);

const NewsletterSubscriber = mongoose.model('NewsletterSubscriber', newsletterSchema);

// Known legacy demo/fake student identifiers
const FAKE_DEMO_IDS = ['stu_1', 'stu_2', 'stu_3', 'stu_4', 'stu_5', 'stu_6'];
const FAKE_DEMO_NAMES = [
  'Maya Lin',
  'David Kim',
  'Lucas Rossi',
  'Elena Rostova',
  'Ethan Blake',
  'Sofia Al-Mansoor',
  'Zaid Al-Mansoor'
];

// Clean legacy demo / fake students from MongoDB Atlas
async function cleanDemoDataIfExists() {
  try {
    const result = await Student.deleteMany({
      $or: [
        { id: { $in: FAKE_DEMO_IDS } },
        { name: { $in: FAKE_DEMO_NAMES } }
      ]
    });
    if (result.deletedCount > 0) {
      console.log(`🧹 Cleaned up ${result.deletedCount} legacy demo student record(s) from MongoDB Atlas.`);
    }
  } catch (err) {
    console.error('⚠️ Notice checking demo data:', err.message);
  }
}

// Connection State Tracking
let lastMongoError = null;
let isConnecting = false;

async function connectToMongo() {
  if (mongoose.connection.readyState === 1 || isConnecting) return;
  isConnecting = true;
  console.log('🔄 Connecting to MongoDB Atlas via Mongoose...');
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 8000
    });
    lastMongoError = null;
    isConnecting = false;
    console.log('🚀 Connected successfully to MongoDB Atlas cluster via Mongoose!');
    await cleanDemoDataIfExists();
  } catch (err) {
    isConnecting = false;
    lastMongoError = err.message;
    console.error('❌ Mongoose / MongoDB Atlas connection notice:', err.message);
    if (err.message.includes('SSL') || err.message.includes('whitelist') || err.message.includes('Could not connect')) {
      console.log('💡 TIP: Whitelist your IP (94.187.16.105 or 0.0.0.0/0) in MongoDB Atlas under Network Access.');
    }
  }
}

// Retry connection every 10 seconds if disconnected
setInterval(() => {
  if (mongoose.connection.readyState === 0) {
    connectToMongo();
  }
}, 10000);

// ============================================================================
// API ENDPOINTS
// ============================================================================

// 1. Health & Connection Status
app.get('/api/status', (req, res) => {
  const stateCode = mongoose.connection.readyState;
  const isConnected = stateCode === 1;
  const stateNames = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  
  res.json({
    status: 'ok',
    dbConnected: isConnected,
    dbState: stateNames[stateCode] || 'unknown',
    database: 'MongoDB Atlas',
    error: lastMongoError,
    ipHelp: '94.187.16.105'
  });
});

// 2. Get All Students (Excludes any fake/demo records)
app.get('/api/students', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      // Trigger a connection attempt
      connectToMongo();
      return res.status(503).json({
        success: false,
        error: 'Mongoose database is currently connecting. If this persists, whitelist your current IP (94.187.16.105 or 0.0.0.0/0) in MongoDB Atlas.',
        dbConnected: false,
        dbState: mongoose.connection.readyState
      });
    }

    const students = await Student.find({
      id: { $nin: FAKE_DEMO_IDS },
      name: { $nin: FAKE_DEMO_NAMES }
    }).sort({ name: 1 });
    res.json({ success: true, data: students });
  } catch (err) {
    console.error('Error fetching students:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch students: ' + err.message });
  }
});

// 3. Create New Student
app.post('/api/students', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      connectToMongo();
      return res.status(503).json({ success: false, error: 'Database connecting, please try again in a moment.' });
    }

    const { name, studentCode, gradeLevel, avatarColor, avatarUrl, imageUrl, notes } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, error: 'Student name is required' });
    }

    const id = req.body.id || `stu_${Date.now()}`;
    const newStudent = new Student({
      id,
      name,
      studentCode: studentCode || '',
      gradeLevel: gradeLevel || '',
      avatarColor: avatarColor || 'indigo',
      avatarUrl: avatarUrl || imageUrl || '',
      notes: notes || '',
      records: req.body.records || {},
      behaviorActions: Array.isArray(req.body.behaviorActions) ? req.body.behaviorActions : []
    });

    await newStudent.save();
    res.status(201).json({ success: true, data: newStudent });
  } catch (err) {
    console.error('Error creating student:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 4. Update Existing Student (Profile or Monthly Grades)
app.put('/api/students/:id', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      connectToMongo();
      return res.status(503).json({ success: false, error: 'Database connecting, please try again in a moment.' });
    }

    const { id } = req.params;
    const updateData = req.body;

    const updatedStudent = await Student.findOneAndUpdate(
      { id },
      { $set: updateData },
      { new: true, upsert: true }
    );

    res.json({ success: true, data: updatedStudent });
  } catch (err) {
    console.error('Error updating student:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 5. Delete Student
app.delete('/api/students/:id', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      connectToMongo();
      return res.status(503).json({ success: false, error: 'Database connecting, please try again in a moment.' });
    }

    const { id } = req.params;
    const result = await Student.findOneAndDelete({ id });
    if (!result) {
      return res.status(404).json({ success: false, error: 'Student not found' });
    }
    res.json({ success: true, message: 'Student deleted successfully' });
  } catch (err) {
    console.error('Error deleting student:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 6. Clear All Students (Permanent Admin Action)
app.post('/api/students/clear', async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      await Student.deleteMany({});
    }
    res.json({ success: true, message: 'All student records cleared successfully', data: [] });
  } catch (err) {
    console.error('Error clearing students:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 7. Reset / Purge Demo Records (Never seeds fake data)
app.post('/api/students/reset', async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      await cleanDemoDataIfExists();
      const students = await Student.find({
        id: { $nin: FAKE_DEMO_IDS },
        name: { $nin: FAKE_DEMO_NAMES }
      }).sort({ name: 1 });
      return res.json({ success: true, message: 'Demo records removed', data: students });
    }
    res.json({ success: true, message: 'Demo records removed (offline)', data: [] });
  } catch (err) {
    console.error('Error purging demo records:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 8. FEKRA Academy Program Registration Endpoint
app.post('/api/registrations', async (req, res) => {
  try {
    const {
      studentName,
      age,
      educationLevel,
      program,
      parentContact,
      preferredSchedule,
      notes,
      lang
    } = req.body || {};

    if (!studentName || !age || !educationLevel || !program || !preferredSchedule) {
      return res.status(400).json({ success: false, error: 'Missing required registration fields.' });
    }

    const regPayload = {
      id: `reg_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      studentName: String(studentName).trim(),
      age: Number(age),
      educationLevel: String(educationLevel).trim(),
      program: String(program).trim(),
      parentContact: parentContact ? String(parentContact).trim() : '',
      preferredSchedule: String(preferredSchedule).trim(),
      notes: notes ? String(notes).trim() : '',
      lang: lang === 'ar' ? 'ar' : 'en'
    };

    if (mongoose.connection.readyState === 1) {
      const saved = await Registration.create(regPayload);
      return res.status(201).json({ success: true, data: saved });
    }

    // Graceful offline acknowledgment so frontend local fallback can confirm cleanly
    return res.status(201).json({ success: true, data: regPayload, offlineFallback: true });
  } catch (err) {
    console.error('Error saving registration:', err.message);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 9. FEKRA Newsletter Subscription Endpoint
app.post('/api/newsletter', async (req, res) => {
  try {
    const email = String((req.body && req.body.email) || '').trim().toLowerCase();
    const lang = req.body && req.body.lang === 'ar' ? 'ar' : 'en';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, error: 'Valid email required.' });
    }
    if (mongoose.connection.readyState === 1) {
      await NewsletterSubscriber.findOneAndUpdate(
        { email },
        { $set: { email, lang } },
        { upsert: true, new: true }
      );
      return res.status(201).json({ success: true, email });
    }
    return res.status(201).json({ success: true, email, offlineFallback: true });
  } catch (err) {
    console.error('Error subscribing to newsletter:', err.message);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Student Tracker Dashboard route
app.get('/tracker', (req, res) => {
  res.sendFile(path.join(__dirname, 'tracker.html'));
});

// Fallback route to serve index.html (FEKRA Academy) for root request
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ============================================================================
// SERVER BOOTSTRAP & DATABASE CONNECTION
// ============================================================================
console.log('🔄 Initializing EduTrack Pulse server...');

const server = app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🎓 EduTrack Pulse server is running!`);
  console.log(`🌐 Local URL: http://localhost:${PORT}`);
  console.log(`======================================================\n`);
  connectToMongo();
});
