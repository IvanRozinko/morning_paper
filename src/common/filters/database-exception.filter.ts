import { ArgumentsHost, Catch, ExceptionFilter, Logger } from "@nestjs/common";
import { DrizzleQueryError } from "drizzle-orm";

@Catch(DrizzleQueryError)
export class DatabaseExceptionFilter implements ExceptionFilter {
    dbErrorCodes = {
        "23505": { "code": 409, "message": "Already Exists" },
        "23503": { "code": 409, "message": "Related record" }
    }
    
    catch(exception: DrizzleQueryError, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const request = ctx.getRequest();
        const response = ctx.getResponse();

        if (exception.cause && 'code' in exception.cause && exception.cause.code as string in this.dbErrorCodes) {
            const dbCode = exception.cause.code as keyof typeof this.dbErrorCodes
            return response.status(this.dbErrorCodes[dbCode].code).json({
                statusCode: this.dbErrorCodes[dbCode].code,
                message: this.dbErrorCodes[dbCode].message,
                path: request.url,
                timestamp: new Date()
            })
        }

        Logger.error(exception.cause?.message, exception.message, exception.stack);
        return response.status(500).json({
            statusCode: 500,
            message: 'Internal server error',
            path: request.url,
            timestamp: new Date()
        });
    }
} 