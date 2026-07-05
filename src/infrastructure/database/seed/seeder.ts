import * as dotenv from 'dotenv';
import { eq } from 'drizzle-orm';
import { db } from '../db.config.js';
import { roles } from '../schema/role.schema.js';
import { users } from '../schema/user.schema.js';
import { hashPassword } from '@/package/utility/bcrypt.js';

dotenv.config();

const ADMINISTRATOR_ROLE_NAME: string = String(process.env.ADMINISTRATOR_ROLE_NAME);
const ADMINISTRATOR_USERNAME: string = String(process.env.ADMINISTRATOR_USERNAME);
const ADMINISTRATOR_FULL_NAME: string = String(process.env.ADMINISTRATOR_FULL_NAME);
const ADMINISTRATOR_PHONE_NUMBER: string = String(process.env.ADMINISTRATOR_PHONE_NUMBER);
const ADMINISTRATOR_PASSWORD: string = String(process.env.ADMINSITRATOR_PASSWORD);

async function runSeed() {
    console.log('🌱 Memulai proses seeding database...');

    try {
        const [newRole] = await db
            .insert(roles)
            .values({
                role_name: ADMINISTRATOR_ROLE_NAME,
            })
            .returning();

        const [newUser] = await db
            .insert(users)
            .values({
                role_id: Number(newRole?.id),
                full_name: ADMINISTRATOR_FULL_NAME,
                username: ADMINISTRATOR_USERNAME,
                phone_number: ADMINISTRATOR_PHONE_NUMBER,
                password: hashPassword(ADMINISTRATOR_PASSWORD),
            })
            .returning();

        await db
            .update(roles)
            .set({ created_by: Number(newUser?.id) })
            .where(eq(roles.id, Number(newRole?.id)));

        await db
            .update(users)
            .set({ created_by: Number(newUser?.id) })
            .where(eq(users.id, Number(newUser?.id)));

        console.log('✅ Seeding selesai.');
    } catch (error) {
        console.error('❌ Gagal melakukan seeding:', error);
    } finally {
        process.exit(0);
    }
}

runSeed();
