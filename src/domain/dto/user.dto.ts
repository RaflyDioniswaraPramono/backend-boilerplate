import {
    maxLength,
    minLength,
    nonEmpty,
    number,
    object,
    pipe,
    regex,
    string,
    transform,
    type InferOutput,
} from 'valibot';

export const UpdateUserDtoRules = pipe(
    object({        
        role_id: number('Id role harus berupa angka !'),
        full_name: pipe(
            string('Nama harus berupa teks !'),
            nonEmpty('Nama tidak boleh kosong !'),
            minLength(5, 'Nama harus melebihi 5 karakter !'),
            maxLength(80, 'Nama tidak boleh melebihi 80 karakter !'),
        ),
        phone_number: pipe(
            string('Nomor telepon harus berupa teks !'),
            nonEmpty('Nomor telepon tidak boleh kosong !'),
            minLength(10, 'Nomor telepon harus melebihi 10 karakter !'),
            maxLength(18, 'Nomor telepon tidak boleh melebihi 18 karakter !'),
            regex(/^(\+62|62|0)8[1-9][0-9]{7,10}$/, 'Format nomor telepon tidak valid !'),
        ),        
    }),
    transform((input) => ({        
        roleId: input.role_id,
        fullName: input.full_name,
        phoneNumber: input.phone_number,        
    })),
);

export type UpdateUserDto = InferOutput<typeof UpdateUserDtoRules>;
