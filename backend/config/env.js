const isLoopbackHost = (hostname) => {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  return host === 'localhost' || host === '::1' || host === '0.0.0.0' || host === '127.0.0.1' || host.endsWith('.localhost');
};

const parseOrigins = (raw) => raw.split(',').map((value) => value.trim()).filter(Boolean);

export function validateRuntimeConfig(env = process.env) {
  const mode = env.NODE_ENV || 'development';
  if (!['development', 'test', 'production'].includes(mode)) {
    throw new Error('NODE_ENV must be development, test, or production.');
  }

  if (!env.JWT_SECRET || env.JWT_SECRET.length < 32 || (mode === 'production' && /replace|change.?me|example/i.test(env.JWT_SECRET))) {
    throw new Error('JWT_SECRET must be a unique secret with at least 32 characters.');
  }

  const mongoUri = (env.MONGODB_URI || env.MONGO_URI)?.trim();
  if (!mongoUri) throw new Error('MONGODB_URI is required. Set it to a valid MongoDB connection URI.');
  const match = mongoUri.match(/^(mongodb(?:\+srv)?:)\/\/([^/?#]+)(?:\/([^?#]*))?(?:\?([^#]*))?$/i);
  if (!match) throw new Error('MONGODB_URI must be a valid MongoDB connection URI beginning with mongodb:// or mongodb+srv://.');
  const [, scheme, authority, database] = match;
  if (database !== 'HabitTracker') {
    throw new Error('MONGODB_URI must target the existing database named HabitTracker with exact capitalization.');
  }
  if (scheme.toLowerCase() === 'mongodb+srv:' && authority.includes(',')) {
    throw new Error('MONGODB_URI using mongodb+srv:// must specify a single cluster hostname.');
  }
  if (authority.startsWith(':') || authority.endsWith('@') || !authority.slice(authority.lastIndexOf('@') + 1)) {
    throw new Error('MONGODB_URI must include a valid MongoDB host.');
  }
  if (database?.includes('/') || /\s/.test(mongoUri)) {
    throw new Error('MONGODB_URI contains invalid whitespace or database path syntax.');
  }
  const authorityHosts = authority.slice(authority.lastIndexOf('@') + 1);
  const hosts = authorityHosts.split(',').map((host) => (
    host.startsWith('[') ? host.slice(1, host.indexOf(']')) : host.replace(/:\d+$/, '')
  ));
  if (hosts.some((host) => !host || (host.includes(':') && !authorityHosts.includes('[')))) {
    throw new Error('MONGODB_URI must include valid MongoDB hostnames.');
  }
  const databaseUrl = { hostname: hosts[0].toLowerCase() };
  if (mode === 'production' && (isLoopbackHost(databaseUrl.hostname) || hosts.some(isLoopbackHost))) {
    throw new Error('Production MONGODB_URI cannot point to a localhost database.');
  }

  const origins = parseOrigins(env.CLIENT_URL || (mode === 'production' ? '' : 'http://localhost:5173'));
  if (!origins.length) throw new Error('CLIENT_URL must contain at least one frontend origin.');
  for (const origin of origins) {
    let parsed;
    try {
      parsed = new URL(origin);
    } catch {
      throw new Error('CLIENT_URL must contain valid frontend origins separated by commas.');
    }
    if (parsed.origin !== origin || (mode === 'production' && (parsed.protocol !== 'https:' || isLoopbackHost(parsed.hostname)))) {
      throw new Error('Production CLIENT_URL values must be HTTPS origins without localhost.');
    }
  }

  const sameSite = (env.COOKIE_SAME_SITE || 'Lax').toLowerCase();
  if (!['lax', 'strict', 'none'].includes(sameSite)) {
    throw new Error('COOKIE_SAME_SITE must be Lax, Strict, or None.');
  }
  if (mode === 'production' && sameSite === 'none' && env.COOKIE_SECURE === 'false') {
    throw new Error('Cross-site cookies require COOKIE_SECURE=true in production.');
  }
  return true;
}

export const getCookieOptions = (env = process.env) => {
  const sameSite = (env.COOKIE_SAME_SITE || 'Lax').toLowerCase();
  const secure = env.NODE_ENV === 'production' || env.COOKIE_SECURE === 'true';
  const domain = env.COOKIE_DOMAIN ? `; Domain=${env.COOKIE_DOMAIN}` : '';
  return { sameSite, secure, domain };
};

