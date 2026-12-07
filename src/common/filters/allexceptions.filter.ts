import { ArgumentsHost, Catch, ExceptionFilter, HttpException, Logger } from "@nestjs/common";

@Catch()                                   
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest();
    const response = ctx.getResponse();
    
    // for not HttpException always reuturn 500 to mitigate security risks
    if (exception instanceof HttpException) {
        const statusCode = exception.getStatus();
        const res = exception.getResponse();
        const message =
        typeof res === 'string'
        ? res
        : (res as { message: string | string[] }).message;
        

        return response.status(statusCode).json({
            statusCode,
            message,
            path: request.url,
            timestamp: new Date()
        });
    } else if (exception instanceof Error) {
        Logger.error(exception.message, exception.stack);
    } else {
            
        Logger.error(String(exception));
    }
    
    return response.status(500).json({
        statusCode: 500,
        message: 'Internal server error',
        path: request.url,
        timestamp: new Date()
    });
  }
}