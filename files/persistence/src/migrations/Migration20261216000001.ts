import { Migration } from '@mikro-orm/migrations'

export class Migration20261216000001 extends Migration {
  override up(): void {
    this.addSql('alter table "upload" add column "ownerId" uuid null')
  }
}
