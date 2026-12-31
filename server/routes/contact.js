import { Router } from 'express'
import Message from '../models/Message.js'

const router = Router()

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

// POST /api/contact — save a contact message
router.post('/', async (req, res) => {
  try {
    const fields = ['name', 'email', 'message'].map(key => req.body?.[key])
    if (fields.some(value => typeof value !== 'string')) {
      return res.status(400).json({ error: 'All fields must be text.' })
    }
    const [name, email, message] = fields.map(value => value.trim())
    if (name.length > 100 || email.length > 160) {
      return res.status(400).json({ error: 'Name or email is too long.' })
    }
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required.' })
    }
    if (!isEmail(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' })
    }
    if (message.length > 2000) {
      return res.status(400).json({ error: 'Message is too long.' })
    }

    await Message.create({ name, email, message })
    return res.status(201).json({ ok: true })
  } catch (err) {
    console.error('Contact save error:', err.message)
    return res.status(500).json({ error: 'Server error. Please try again later.' })
  }
})

export default router
