import { Migration } from '@mikro-orm/migrations'

export class Migration20261209000000 extends Migration {
  override up(): void {
    // The final TypeORM migration already created this table on existing installations.
    this.addSql(`create table if not exists "sending" (
      "id" uuid not null default gen_random_uuid(),
      "email" character varying not null,
      "template" character varying not null,
      "payload" jsonb not null,
      "createdAt" timestamp not null default now(),
      "updatedAt" timestamp not null default now(),
      constraint "PK_ed666bd3ce16f8faf2732dad5c5" primary key ("id")
    )`)
  }
}
