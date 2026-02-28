"use server";

import { prisma } from "@/lib/prisma-client";
import { TransactionType } from "@prisma/client";

export async function seedCategories() {
    const categories = [
        { name: "Makanan & Minuman", type: TransactionType.EXPENSE },
        { name: "Transportasi", type: TransactionType.EXPENSE },
        { name: "Belanja", type: TransactionType.EXPENSE },
        { name: "Tagihan & Utilitas", type: TransactionType.EXPENSE },
        { name: "Hiburan", type: TransactionType.EXPENSE },
        { name: "Kesehatan", type: TransactionType.EXPENSE },
        { name: "Gaji", type: TransactionType.INCOME },
        { name: "Investasi", type: TransactionType.INCOME },
        { name: "Hadiah", type: TransactionType.INCOME },
        { name: "Lainnya", type: TransactionType.INCOME },
    ];

    try {
        const count = await prisma.category.count();
        if (count === 0) {
            await prisma.category.createMany({
                data: categories,
            });
            console.log("Categories seeded successfully.");
            return { success: true, message: "Kategori berhasil ditambahkan." };
        }
        return { success: true, message: "Kategori sudah ada." };
    } catch (error) {
        console.error("Seed Error:", error);
        return { success: false, message: "Gagal melakukan seeding kategori." };
    }
}

export async function ensureDefaultUser() {
    try {
        const user = await prisma.user.findFirst();
        if (!user) {
            await prisma.user.create({
                data: {
                    email: "user@example.com",
                    name: "User Duitku",
                },
            });
            return { success: true, message: "User default dibuat." };
        }
        return { success: true, message: "User sudah ada." };
    } catch (error) {
        console.error("User Init Error:", error);
        return { success: false, message: "Gagal menyiapkan user default." };
    }
}
