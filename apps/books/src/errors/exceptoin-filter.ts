import {
  Catch,
  RpcExceptionFilter,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { RpcException } from '@nestjs/microservices';
import { Response } from 'express';

@Catch(RpcException)
export class ExceptionFilter implements RpcExceptionFilter<RpcException> {
  catch(exception: any, host: ArgumentsHost): Observable<any> {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const status =
      exception instanceof RpcException
        ? HttpStatus.BAD_GATEWAY
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof RpcException
        ? exception.message
        : 'Internal Server Error';

    console.log('exception', status);
    console.log('exception', message);

    return throwError(() => message);
  }
}
