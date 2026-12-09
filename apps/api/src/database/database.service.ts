import { Injectable, OnApplicationShutdown } from '@nestjs/common';
import Postgres from 'postgres';
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { drizzle } from 'drizzle-orm/postgres-js';
import { ConfigService } from '@nestjs/config';
import * as schema from './schema/index.js';

@Injectable()
export class DatabaseService implements OnApplicationShutdown {
  private readonly client: ReturnType<typeof Postgres>;
  public readonly db: PostgresJsDatabase<typeof schema>;

  constructor(private readonly config: ConfigService) {
    const connectionString = this.config.getOrThrow<string>('DATABASE_URL');

    this.client = Postgres(connectionString);
    this.db = drizzle(this.client, { schema });
  }

  async onApplicationShutdown() {
    await this.client.end();
  }
}
