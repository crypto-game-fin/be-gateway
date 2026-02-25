import { AppController } from './app.controller';
import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from './common/config/configuration';
import { CustomHttpModule } from './global/custom-http/custom-http.module';
import { RedisModule } from './global/redis/redis.module';
import { RmqModule } from './global/rmq/rmq.module';
import { UserAuthMiddleware } from './middleware/users/user-auth.middleware';
import { ReverseProxyUserMiddleware } from './middleware/users/users.proxy.middleware';
import {
  CreditAuthMiddleware,
  PaymentsMainnetAuthMiddleware,
  PaymentsMainnetAutoDepositAuthMiddleware,
  PaymentsTestnetAuthMiddleware,
  PaymentsTestnetAutoDepositAuthMiddleware,
  ReverseProxyCreditMiddleware,
  ReverseProxyPaymentsTestnetAutoDepositMiddleware,
  ReverseProxyPaymentsMainnetAutoDepositMiddleware,
  ReverseProxyPaymentsMainnetMiddleware,
  ReverseProxyPaymentsTestnetMiddleware,
} from './middleware';
import {
  creditService,
  evenOddService,
  lottoService,
  paymentMainnetAutoDepositService,
  paymentMainnetService,
  paymentTestnetAutoDepositService,
  paymentTestnetService,
  underOverService,
  userService,
} from './common/constants/service-name';
import { GoogleOauthStrategy } from './strategies/google_jwt.strategy';
import { APP_FILTER } from '@nestjs/core';
import { AllExceptionsFilter, HttpExceptionFilter } from './filters';
import {
  LottoAuthMiddleware,
  ReverseProxyLottoMiddleware,
} from './middleware/lotto';
import {
  ReverseProxyUnderOverMiddleware,
  UnderOverAuthMiddleware,
} from './middleware/under-over';
import {
  EvenOddAuthMiddleware,
  ReverseProxyEvenOddMiddleware,
} from './middleware/even-odd';

const strategy = [GoogleOauthStrategy];
const exceptionFilters = [
  {
    provide: APP_FILTER,
    useClass: AllExceptionsFilter,
  },
  {
    provide: APP_FILTER,
    useClass: HttpExceptionFilter,
  },
];
@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
      isGlobal: true,
    }),
    CustomHttpModule,
    RedisModule,
    RmqModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        global: true,
        secret: configService.get<string>('auth.accessTokenSecret'),
        signOptions: { expiresIn: '3600s' },
      }),
    }),
  ],
  controllers: [AppController],
  providers: [...strategy, ...exceptionFilters],
})
export class AppModule {
  constructor() {}

  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(UserAuthMiddleware)
      .forRoutes({ path: `${userService}/*`, method: RequestMethod.ALL })
      .apply(ReverseProxyUserMiddleware)
      .forRoutes({ path: `${userService}/*`, method: RequestMethod.ALL });

    consumer
      .apply(PaymentsMainnetAuthMiddleware)
      .forRoutes({
        path: `${paymentMainnetService}/*`,
        method: RequestMethod.ALL,
      })
      .apply(ReverseProxyPaymentsMainnetMiddleware)
      .forRoutes({
        path: `${paymentMainnetService}/*`,
        method: RequestMethod.ALL,
      });
    consumer
      .apply(PaymentsMainnetAutoDepositAuthMiddleware)
      .forRoutes({
        path: `${paymentMainnetAutoDepositService}/*`,
        method: RequestMethod.ALL,
      })
      .apply(ReverseProxyPaymentsMainnetAutoDepositMiddleware)
      .forRoutes({
        path: `${paymentMainnetAutoDepositService}/*`,
        method: RequestMethod.ALL,
      });

    consumer
      .apply(PaymentsTestnetAuthMiddleware)
      .forRoutes({
        path: `${paymentTestnetService}/*`,
        method: RequestMethod.ALL,
      })
      .apply(ReverseProxyPaymentsTestnetMiddleware)
      .forRoutes({
        path: `${paymentTestnetService}/*`,
        method: RequestMethod.ALL,
      });
    consumer
      .apply(PaymentsTestnetAutoDepositAuthMiddleware)
      .forRoutes({
        path: `${paymentTestnetAutoDepositService}/*`,
        method: RequestMethod.ALL,
      })
      .apply(ReverseProxyPaymentsTestnetAutoDepositMiddleware)
      .forRoutes({
        path: `${paymentTestnetAutoDepositService}/*`,
        method: RequestMethod.ALL,
      });

    consumer
      .apply(CreditAuthMiddleware)
      .forRoutes({ path: `${creditService}/*`, method: RequestMethod.ALL })
      .apply(ReverseProxyCreditMiddleware)
      .forRoutes({ path: `${creditService}/*`, method: RequestMethod.ALL });

    consumer
      .apply(LottoAuthMiddleware)
      .forRoutes({ path: `${lottoService}/*`, method: RequestMethod.ALL })
      .apply(ReverseProxyLottoMiddleware)
      .forRoutes({ path: `${lottoService}/*`, method: RequestMethod.ALL });

    consumer
      .apply(UnderOverAuthMiddleware)
      .forRoutes({ path: `${underOverService}/*`, method: RequestMethod.ALL })
      .apply(ReverseProxyUnderOverMiddleware)
      .forRoutes({ path: `${underOverService}/*`, method: RequestMethod.ALL });

    consumer
      .apply(EvenOddAuthMiddleware)
      .forRoutes({ path: `${evenOddService}/*`, method: RequestMethod.ALL })
      .apply(ReverseProxyEvenOddMiddleware)
      .forRoutes({ path: `${evenOddService}/*`, method: RequestMethod.ALL });
  }
}
