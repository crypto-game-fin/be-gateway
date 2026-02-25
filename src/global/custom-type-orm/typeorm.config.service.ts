import { TypeOrmOptionsFactory, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
  constructor(private configService: ConfigService) {}

  createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      type: 'postgres',
      host: this.configService.get<string>('database.host'),
      port: Number(this.configService.get<number>('database.port')),
      username: this.configService.get<string>('database.user'),
      password: this.configService.get<string>('database.pass'),
      database: this.configService.get<string>('database.name'),
      entities: [__dirname + '/../**/*.entity{.ts,.js}'],
      synchronize: true,
      migrationsRun: false,
      migrationsTableName: 'custom_migration_table',
      migrations: [__dirname + 'migration/*.js'],
      autoLoadEntities: true,
      logging: ['query', 'error'],
    };
  }
}
