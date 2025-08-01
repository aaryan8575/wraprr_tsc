import { Migration } from '@mikro-orm/migrations';

export class Migration20250712111657 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "product-features" ("id" text not null, "name" text not null, "icon" text null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "product-features_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_product-features_deleted_at" ON "product-features" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "product-features" cascade;`);
  }

}
