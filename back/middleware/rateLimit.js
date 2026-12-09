// Tiny in-memory limiter: max `limit` requests per IP per window.
// Resets when the server restarts, which is fine for a contact form.
const hits = new Map();

const rateLimit = ({ limit = 5, windowMs = 60 * 60 * 1000 } = {}) => (req, res, next) => {
  const now = Date.now();
  const key = req.ip;
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);

  if (recent.length >= limit) {
    return res.status(429).json({ error: 'Too many messages. Please try again later.' });
  }

  recent.push(now);
  hits.set(key, recent);
  next();
};

module.exports = rateLimit;
