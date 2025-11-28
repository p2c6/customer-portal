require('dotenv').config();

const express = require('express');
const fetch = require('node-fetch').default;
const router = express.Router();
const { db } = require('../db');

const SERVICE_BASE = process.env.SERVICEM8_BASE || 'https://api.servicem8.com';
const API_KEY = process.env.SERVICEM8_API_KEY || '';

async function requireSession(req, res, next) {
  await db.read();

  const session = req.cookies.session;
  if (!session || !db.data.sessions[session]) {
    return res.status(401).send({ error: 'unauth' });
  }

  req.userId = db.data.sessions[session].userId;
  next();
}

// ---------------------- GET ALL BOOKINGS ----------------------
router.get('/', requireSession, async (req, res) => {
  if (!API_KEY) {
    return res.status(500).send({ error: 'Missing ServiceM8 API key' });
  }

  try {
    // Fetch company info
    const companyRes = await fetch(`${SERVICE_BASE}/api_1.0/company.json`, {
      headers: { 'X-API-Key': API_KEY }
    });
    const company = await companyRes.json();

    // Fetch actual bookings/jobs
    const bookingsRes = await fetch(`${SERVICE_BASE}/api_1.0/job.json`, {
      headers: { 'X-API-Key': API_KEY }
    });
    const bookingsData = await bookingsRes.json();

    // Map ServiceM8 response to frontend-friendly format
    const bookings = bookingsData.map(job => ({
      id: job.uuid,
      title: job.job_description || job.work_done_description || 'Booking',
      date: job.date,
      status: job.status,
      company: company.find(c => c.uuid === job.company_uuid)?.name || 'Unknown'
    }));

    return res.send({ company, bookings });
  } catch (e) {
    console.error('Error fetching ServiceM8 data:', e);
    return res.status(500).send({ error: 'Failed to fetch bookings' });
  }
});

// ---------------------- ATTACHMENTS ----------------------
router.get('/:id/attachments', requireSession, async (req, res) => {
  const bookingId = req.params.id;

  if (!API_KEY) return res.status(500).send({ error: 'Missing API key' });

  try {
    const resAttachments = await fetch(
      `${SERVICE_BASE}/api_1.0/dboattachment.json`,
      { headers: { 'X-API-Key': API_KEY } }
    );

    const allAttachments = await resAttachments.json();
    console.log('allattachments', allAttachments);

    // Filter attachments for this job
    const attachments = allAttachments
      .filter(att =>
        att.related_object === 'job' &&
        att.related_object_uuid === bookingId
      )
      .map(att => ({
        id: att.uuid,
        name: att.attachment_name,
        url: `${SERVICE_BASE}/api_1.0/dboattachment/${att.uuid}.json`
      }));

    res.send({ attachments });
  } catch (e) {
    console.error('Error fetching attachments:', e);
    res.status(500).send({ error: 'Failed to fetch attachments' });
  }
});

// ---------------------- GET SINGLE BOOKING ----------------------
router.get('/:id', requireSession, async (req, res) => {
  const bookingId = req.params.id;

  const jobRes = await fetch(`${SERVICE_BASE}/api_1.0/job.json`, {
    headers: { 'X-API-Key': API_KEY }
  });

  const jobs = await jobRes.json();
  const job = jobs.find(j => j.uuid === bookingId);

  if (!job) return res.status(404).send({ error: 'Booking not found' });

  res.send({
    id: job.uuid,
    title: job.job_description || 'Booking',
    date: job.date,
    status: job.status,
    notes: job.work_done_description || '',
    job_address: job.job_address || ''
  });
});

// ---------------------- POST MESSAGE ----------------------
router.post('/:id/messages', requireSession, async (req, res) => {
  await db.read();

  const { text } = req.body;

  const message = {
    id: Date.now().toString(),
    bookingId: req.params.id,
    userId: req.userId,
    text,
    created_at: new Date().toISOString()
  };

  db.data.messages.push(message);
  await db.write();

  res.send({ message });
});

// ---------------------- GET BOOKING MESSAGES ----------------------
router.get('/:id/messages', requireSession, async (req, res) => {
  await db.read();

  const msgs = db.data.messages.filter(
    m => m.bookingId === req.params.id
  );

  res.send({ messages: msgs });
});

module.exports = router;
