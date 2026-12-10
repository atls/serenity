import { Migration } from '@mikro-orm/migrations'

export class Migration20261209000003 extends Migration {
  override up(): void {
    this.addSql(`create table if not exists "view" (
      id serial primary key, version integer not null default 0,
      subject varchar not null, resource varchar not null, "createdAt" timestamp not null default now()
    )`)
    this.addSql(
      `create unique index if not exists "IDX_09bdf7cb878aac917493d5dc46" on "view" (subject, resource)`
    )
    this.addSql(`create table if not exists counter (
      id varchar primary key, version integer not null default 0, value integer not null default 0,
      "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now()
    )`)
    this.addSql(
      'create table if not exists activity (id varchar primary key, last timestamp not null)'
    )
    this.addSql(`do $$ begin
      if not exists (select 1 from information_schema.columns where table_schema=current_schema()
        and table_name='counter' and column_name='id' and data_type='character varying')
        or not exists (select 1 from information_schema.columns where table_schema=current_schema()
        and table_name='view' and column_name='id' and data_type='integer')
      then raise exception 'Hits storage must use the final TypeORM primary keys before adoption';
      end if;
    end $$`)
  }
}
