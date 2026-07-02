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

export const SignUpDtoRules = pipe(
    object({
        role_id: number('Id role harus berupa angka !'),
        username: pipe(
            string('Username harus berupa teks !'),
            nonEmpty('Username tidak boleh kosong !'),
            maxLength(24, 'Username tidak boleh melebihi 24 karakter !'),
        ),
        password: pipe(
            string('Password harus berupa teks !'),
            nonEmpty('Password tidak boleh kosong !'),
            minLength(3, 'Password tidak boleh melebihi 24 karakter !'),
        ),
        full_name: pipe(
            string('Nama harus berupa teks !'),
            nonEmpty('Nama tidak boleh kosong !'),
            minLength(5, 'Nama harus melebihi 5 karakter !'),
            maxLength(80, 'Nama tidak boleh melebihi 80 karakter !'),
        ),
        phone_number: pipe(
            string('Nomor telepon harus berupa teks !'),
            nonEmpty('Nomor telepon tidak boleh kosong !'),
            minLength(10, 'Nomor telepon harus melebihi 5 karakter !'),
            maxLength(18, 'Nomor telepon tidak boleh melebihi 18 karakter !'),
            regex(/^(\+62|62|0)8[1-9][0-9]{7,10}$/, 'Format nomor telepon tidak valid !'),
        ),
    }),
    transform((input) => ({
        roleId: input.role_id,
        username: input.username,
        password: input.password,
        fullName: input.full_name,
        phoneNumber: input.phone_number,
    })),
);
export type SignUpDto = InferOutput<typeof SignUpDtoRules>;

export const SignInDtoRules = object({
    username: pipe(
        string('Username harus berupa teks !'),
        nonEmpty('Username tidak boleh kosong !'),
        minLength(3, 'Username harus melebihi 3 karakter'),
    ),
    password: pipe(
        string('Password harus berupa teks !'),
        nonEmpty('Password tidak boleh kosong !'),
        minLength(3, 'Password harus melebihi 3 karakter'),
    ),
});
export type SignInDto = InferOutput<typeof SignInDtoRules>;
