// src/middleware/csrf.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { doubleCsrf } from 'csrf-csrf';

const doubleCsrfOptions = {
  getSecret: () => "secretbro123",
  getSessionIdentifier: (req: Request) => {
    return req.ip + (req.headers['user-agent'] || ''); // simple fallback
  },
  cookieName: 'x-csrf-token',
  size: 64,
  cookieOptions: {
    httpOnly: true,
    secure: false, // set to true in prod
    sameSite: 'strict' as const,
  },
};

const { validateRequest, generateCsrfToken } = doubleCsrf(doubleCsrfOptions);

@Injectable()
export class CsrfMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const valid = validateRequest(req);
    if (!valid) {
      return res.status(403).json({ message: 'Invalid CSRF token 😤' });
    }
    next();
  }
}

// Export token generator to use in controller
export const csrfUtils = {
  generateCsrfToken,
  validateRequest,
};