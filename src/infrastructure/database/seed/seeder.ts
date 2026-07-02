import * as dotenv from 'dotenv';
import { eq } from 'drizzle-orm';
import { db } from '../db.config.js';
import { roles } from '../schema/role.schema.js';
import { users } from '../schema/user.schema.js';
import { hashPassword } from '@/package/utility/bcrypt.js';

dotenv.config();

async function runSeed() {
    console.log('🌱 Memulai proses seeding database...');

    try {
        const [newRole] = await db
            .insert(roles)
            .values({
                role_name: 'Super Admin',
            })
            .returning();        

        const [newUser] = await db
            .insert(users)
            .values({
                role_id: Number(newRole?.id),
                full_name: 'System Administrator',
                username: 'admin',
                phone_number: '081234567890',
                password: hashPassword('admin123'),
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
