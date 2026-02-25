import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { Request, Response } from 'express';
import * as httpProxy from 'http-proxy';

@Injectable()
export class WebSocketProxy implements OnModuleInit {
  private proxy: httpProxy;

  constructor(
    @Inject(HttpAdapterHost) private httpAdapterHost: HttpAdapterHost,
  ) {}

  onModuleInit() {
    const server = this.httpAdapterHost.httpAdapter.getHttpServer();

    // Khởi tạo proxy server
    this.proxy = httpProxy.createProxyServer({
      target: 'http://localhost:3006', // Server đích WebSocket
      ws: true, // Bật hỗ trợ WebSocket
      changeOrigin: true,
      secure: true,
    });

    // Thiết lập proxy cho các kết nối WebSocket
    server.on('upgrade', (req: Request, socket, head) => {
      console.log('hello websocket  ', req.url);
      if (req.url.startsWith('/under-over-service-wss')) {
        req.url = req.url.replace('/under-over-service-wss', '/');
        this.proxy.ws(req, socket, head);
      } else {
        socket.destroy(); // Hoặc xử lý theo cách khác
      }
    });

    // Thiết lập proxy cho các yêu cầu HTTP (bao gồm long polling)
    server.on('request', (req: Request, res: Response) => {
      console.log('hello http  ', req.url);
      if (req.url.startsWith('/under-over-service-wss')) {
        req.url = req.url.replace('/under-over-service-wss', '/');
        this.proxy.web(req, res);
      }
    });
  }
}
