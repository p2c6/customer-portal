const express = require('express');
const router = express.Router();
const { db } = require('../db'); // ← must destructure
const { v4: uuidv4 } = require('uuid');

router.post('/login', async (req, res) => {
  const { email, phone } = req.body;
  if (!email || !phone) return res.status(400).send({ error: 'email+phone required' });

  await db.read();

  let user = db.data.users.find(u => u.email === email && u.phone === phone);
  if (!user) {
    user = { id: uuidv4(), email, phone, created_at: new Date().toISOString() };
    db.data.users.push(user);
  }

  const sessionId = uuidv4();
  db.data.sessions[sessionId] = { userId: user.id, created_at: new Date().toISOString() };

  await db.write();

  res.cookie('session', sessionId, { httpOnly: true, sameSite: 'lax' });
  res.send({ user });
});

router.get('/check', async (req, res) => {
  const session = req.cookies.session;
  await db.read();
  
  if (session && db.data.sessions[session]) {
    const userId = db.data.sessions[session].userId;
    const user = db.data.users.find(u => u.id === userId);
    return res.send({ authenticated: true, user });
  }
  
  res.send({ authenticated: false });
});

router.post('/logout', async (req, res) => {
  const session = req.cookies.session;
  await db.read();
  if (session && db.data.sessions[session]) {
    delete db.data.sessions[session];
    await db.write();
  }
  res.clearCookie('session');
  res.send({ ok: true });
});

module.exports = router;
