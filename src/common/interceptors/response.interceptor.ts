import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
    HttpException,
    HttpStatus,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const start = Date.now();

        return next.handle().pipe(
            map((data) => {
                const duration = Date.now() - start;
                const statusCode = context.switchToHttp().getResponse().statusCode;

                return {
                    message: data,
                    responseCode: statusCode,
                    timeExecution: new Date().toISOString(),
                    duration: `${duration}ms`,
                };
            }),

            catchError((error) => {
                const duration = Date.now() - start;
                const statusCode =
                    error instanceof HttpException
                        ? error.getStatus()
                        : HttpStatus.INTERNAL_SERVER_ERROR;

                const errorMessage =
                    error instanceof HttpException
                        ? error.getResponse()
                        : error.message;

                return throwError(() => new HttpException(
                    {
                        error: typeof errorMessage === 'string' ? errorMessage : (errorMessage as any).message || errorMessage,
                        errorCode: statusCode,
                        timeExecution: new Date().toISOString(),
                        errorStack: error.stack,
                        duration: `${duration}ms`,
                    },
                    statusCode,
                ));
            }),
        );
    }
}
