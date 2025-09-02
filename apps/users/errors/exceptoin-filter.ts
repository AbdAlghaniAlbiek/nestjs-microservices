import {
  Catch,
  RpcExceptionFilter,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  BadGatewayException,
  BadRequestException,
} from '@nestjs/common';
import { Observable, throwError, timestamp } from 'rxjs';
import { RpcException } from '@nestjs/microservices';
import { Request, Response } from 'express';

@Catch(RpcException)
export class ExceptionFilter implements RpcExceptionFilter<RpcException> {
  catch(exception: any, host: ArgumentsHost): Observable<any> {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof RpcException
        ? (exception.getError() as any).status
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof RpcException
        ? exception.message
        : 'Internal Server Error';

    return throwError(() => ({
      status,
      message,
    }));
  }
}
