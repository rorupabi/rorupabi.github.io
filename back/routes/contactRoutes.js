const express = require('express');
const rateLimit = require('../middleware/rateLimit');
const { sendContactEmail } = require('../controllers/contactController');

const router = express.Router();

router.post('/send-email', rateLimit({ limit: 5 }), sendContactEmail);

module.exports = router;
