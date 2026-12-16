import { Migration } from '@mikro-orm/migrations'

export class Migration20261216000001 extends Migration {
  override async up(): Promise<void> {
    this.addSql(`create table project_publication_outbox (
      project_id varchar primary key references project(id) on delete cascade,
      available_at timestamptz not null default now()
    )`)
    this.addSql(
      'create index project_publication_due on project_publication_outbox (available_at,project_id)'
    )
  }
}
