import { MigrationInterface, QueryRunner } from 'typeorm'

export class AddUserPhoneColumn1700000000001 implements MigrationInterface {
  name = 'AddUserPhoneColumn1700000000001'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "user" ADD COLUMN "phone" varchar
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "user" DROP COLUMN "phone"
    `)
  }
}