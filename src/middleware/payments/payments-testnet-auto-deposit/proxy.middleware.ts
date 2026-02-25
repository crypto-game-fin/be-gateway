import { Inject, NestMiddleware } from '@nestjs/common';
import { RequestHandler } from '@nestjs/common/interfaces';
import { ConfigService } from '@nestjs/config';
import { Request, Response } from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { TUserRequest } from 'src/common/constants';

export class ReverseProxyPaymentsTestnetAutoDepositMiddleware
  implements NestMiddleware
{
  private proxy: RequestHandler;

  constructor(@Inject(ConfigService) private configService: ConfigService) {
    const hostname = this.configService.get<string>(
      'payments.testnetAutoDeposit.hostname',
    );
    const port = this.configService.get<number>(
      'payments.testnetAutoDeposit.port',
    );
    this.proxy = createProxyMiddleware({
      target: `http://${hostname}:${port.toString()}`,
      pathRewrite: {
        '/payment-testnet-auto-deposit-service': '/',
      },
      changeOrigin: true,
      secure: true,
      on: {
        proxyReq: (proxyReq, req: Request) => {
          const user = req.user as TUserRequest;
          if (user && user?.userId && user?.paymentId && user?.creditId) {
            proxyReq.setHeader('x-user-id', user.userId);
            proxyReq.setHeader('x-payment-id', user.paymentId);
            proxyReq.setHeader('x-credit-id', user.creditId);
          }
          if (req.body) {
            const bodyData = JSON.stringify(req.body);
            proxyReq.setHeader('Content-Type', 'application/json');
            proxyReq.setHeader('Content-Length', Buffer.byteLength(bodyData));
            proxyReq.write(bodyData);
          }
        },
      },
    });
  }

  async use(req: Request, res: Response, next: () => void) {
    this.proxy(req, res, next);
  }
}
