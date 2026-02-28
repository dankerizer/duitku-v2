import { z } from "zod";
import { TransactionType } from "@prisma/client";

export const transactionSchema = z.object({
    id: z.string().uuid().optional(),
    type: z.nativeEnum(TransactionType),
    amount: z.coerce.number().positive("Nominal harus lebih dari 0"),
    categoryId: z.string().uuid("Kategori tidak valid"),
    date: z.date({
        required_error: "Tanggal harus diisi",
    }),
    description: z.string().optional(),
});

export type TransactionInput = z.infer<typeof transactionSchema>;
