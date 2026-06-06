import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        const start = Date.now();
        const { method, originalUrl } = req;

        console.log(`[${method}] ${originalUrl} — Started at ${new Date().toISOString()}`);

        res.on('finish', () => {
            const duration = Date.now() - start;
            console.log(`[${method}] ${originalUrl} — ${res.statusCode} — ${duration}ms`);
        });

        next();
    }
}
