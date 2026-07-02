import { maxLength, minLength, nonEmpty, object, pipe, string, transform, type InferOutput } from 'valibot';

export const RoleDtoRules = pipe(
    object({
        role_name: pipe(
            string('Nama role harus berupa teks !'),
            nonEmpty('Nama role tidak boleh kosong !'),
            minLength(2, 'Nama role harus melebihi 2 karakter !'),
            maxLength(32, 'Nama role tidak boleh melebihi 32 karakter !'),
        ),
    }),
    transform((input) => ({
        roleName: input.role_name,
    })),
);

export type RoleDto = InferOutput<typeof RoleDtoRules>;
