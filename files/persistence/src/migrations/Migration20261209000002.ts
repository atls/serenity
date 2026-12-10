import { Migration } from '@mikro-orm/migrations'

export class Migration20261209000002 extends Migration {
  override up(): void {
    this.addSql(
      `CREATE TABLE IF NOT EXISTS "upload" ("id" uuid NOT NULL, "version" integer NOT NULL DEFAULT 0, "type" character varying NOT NULL, "name" character varying NOT NULL, "url" character varying NOT NULL, "fields" jsonb NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_1fe8db121b3de4ddfa677fc51f3" PRIMARY KEY ("id"))`
    )
    this.addSql(
      `CREATE TABLE IF NOT EXISTS "file" ("id" uuid NOT NULL, "version" integer NOT NULL DEFAULT 0, "type" character varying NOT NULL, "name" character varying NOT NULL, "url" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_36b46d232307066b3a2c9ea3a1d" PRIMARY KEY ("id"))`
    )
  }
}
