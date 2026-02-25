import { Test, TestingModule } from '@nestjs/testing';
import { CustomHttpService } from './custom-http.service';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule, ConfigService } from '@nestjs/config';

describe('CustomHttpService', () => {
  let service: CustomHttpService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        HttpModule.registerAsync({
          imports: [ConfigModule],
          useFactory: async (configService: ConfigService) => ({
            timeout: configService.get<number>('httpTimeout'),
            maxRedirects: configService.get<number>('httpMaxRedirects'),
          }),
          inject: [ConfigService],
        }),
      ],
      providers: [CustomHttpService],
    }).compile();

    service = module.get<CustomHttpService>(CustomHttpService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
  // it('retreiveDataFromApi', async () => {
  //   const result: unknown[] = await service.retreiveDataFromApi(
  //     httpMethods.get,
  //     'https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1m&limit=1',
  //   );
  //   expect(result.length).toBeGreaterThan(0);
  // });
  // it('sendHttpPromise', async () => {
  //   const resp = await service.sendHttpPromise(
  //     httpMethods.get,
  //     'https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1m&limit=1',
  //   );
  //   expect(resp.status).toEqual(200);
  //   expect(resp.statusText).toEqual('OK');
  // });
});
