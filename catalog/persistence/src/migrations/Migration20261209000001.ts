import { Migration } from '@mikro-orm/migrations'

export class Migration20261209000001 extends Migration {
  override up(): void {
    this.addSql(`create table if not exists "category_group" (
      id uuid primary key, name character varying not null,
      version integer not null default 0,
      "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now()
    )`)
    this.addSql(`create table if not exists "category" (
      id uuid primary key, name character varying not null,
      "groupId" uuid references "category_group" (id),
      version integer not null default 0,
      "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now()
    )`)
    this.addSql(`do $$ begin
      if exists (select 1 from information_schema.columns
        where table_schema = current_schema() and table_name in ('category_group', 'category')
        and column_name in ('id', 'groupId') and data_type <> 'uuid')
      then raise exception 'Catalog requires the UUID schema before adoption';
      end if;
    end $$`)
  }
}
