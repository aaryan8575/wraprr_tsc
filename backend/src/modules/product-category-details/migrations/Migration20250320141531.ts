import { Migration } from '@mikro-orm/migrations';

export class Migration20250320141531 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "category_details" add column if not exists "variant_as_product" boolean not null default false;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_category_details_deleted_at" ON "category_details" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop index if exists "IDX_category_details_deleted_at";`);
    this.addSql(`alter table if exists "category_details" drop column if exists "variant_as_product";`);
  }

}
