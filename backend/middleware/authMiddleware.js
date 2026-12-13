import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { getCookieOptions } from '../config/env.js';
export const requireAuth = async (req, res, next) => {
  let payload;
  // Prefer the explicit API token. A stale cookie must not override a refreshed Bearer token.
  const bearerToken = req.headers.authorization?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
  const cookieToken = req.headers.cookie?.split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith('habitflow='))
    ?.slice('habitflow='.length);
  const token = bearerToken || cookieToken;
  if (!token) return res.status(401).json({ message: 'Please sign in to continue.' });
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: 'Please sign in again.' });
  }
  try {
    const user = await User.findById(payload.sub).select('_id name email preferences timezone');
    if (!user) return res.status(401).json({ message: 'Session is no longer valid.' });
    req.user = user;
    return next();
  } catch (error) {
    return next(error);
  }
};
export const clearSession = (res) => {
  const { sameSite, secure, domain } = getCookieOptions();
  res.setHeader('Set-Cookie', `habitflow=; HttpOnly; SameSite=${sameSite}; Path=/; Max-Age=0${secure ? '; Secure' : ''}${domain}`);
};

export const issueSession = (res, user, remember = false) => {
  const expiresIn = remember ? '30d' : '7d';
  const maxAge = remember ? 30 * 86400 : 7 * 86400;
  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn });
  const { sameSite, secure, domain } = getCookieOptions();
  res.setHeader('Set-Cookie', `habitflow=${token}; HttpOnly; SameSite=${sameSite}; Path=/; Max-Age=${maxAge}${secure ? '; Secure' : ''}${domain}`);
  return token;
};
