import { Migration } from '@mikro-orm/migrations'

export class Migration20261218000001 extends Migration {
  override up(): void {
    this.addSql(`create table profiles (
    identity_id text collate "C" primary key check (length(identity_id) > 0),
    type text not null check (type in ('customer','specialist')),
    first_name text not null,
    last_name text not null,
    photo_id text,
    phone text,
    address text,
    website text
  )`)
  }
}
