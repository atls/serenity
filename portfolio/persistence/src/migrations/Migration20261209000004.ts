import { Migration } from '@mikro-orm/migrations'

export class Migration20261209000004 extends Migration {
  override up(): void {
    this.addSql(`create table if not exists portfolio (
      id uuid not null primary key, version integer not null default 0,
      "userId" varchar not null, name varchar not null, images text,
      "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now()
    )`)
  }
}
