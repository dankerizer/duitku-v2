"use server";

import { prisma } from "@/lib/prisma-client";
import { revalidatePath } from "next/cache";
import { transactionSchema, TransactionInput } from "../types/transaction-types";
import { TransactionType } from "@prisma/client";

export async function createTransaction(data: TransactionInput) {
    const validatedFields = transactionSchema.safeParse(data);

    if (!validatedFields.success) {
        return { error: "Data tidak valid", details: validatedFields.error.flatten() };
    }

    try {
        // Note: Assuming a default user for now as auth is not yet implemented
        // In a real app, userId should come from the session
        const defaultUser = await prisma.user.findFirst();
        if (!defaultUser) return { error: "User tidak ditemukan" };

        await prisma.transaction.create({
            data: {
                ...validatedFields.data,
                userId: defaultUser.id,
            },
        });

        revalidatePath("/");
        revalidatePath("/transactions");
        return { success: true };
    } catch (error) {
        console.error("Database Error:", error);
        return { error: "Gagal menyimpan transaksi" };
    }
}

export async function deleteTransaction(id: string) {
    try {
        await prisma.transaction.delete({
            where: { id },
        });
        revalidatePath("/");
        revalidatePath("/transactions");
        return { success: true };
    } catch (error) {
        return { error: "Gagal menghapus transaksi" };
    }
}

export async function getTransactions(limit = 10, type?: TransactionType) {
    try {
        const transactions = await prisma.transaction.findMany({
            where: type ? { type } : undefined,
            take: limit,
            orderBy: { date: "desc" },
            include: { category: true },
        });

        return transactions.map(t => ({
            ...t,
            amount: Number(t.amount),
        }));
    } catch (error) {
        console.error("Error fetching transactions:", error);
        return [];
    }
}

export async function getBalanceSummary() {
    try {
        const transactions = await prisma.transaction.findMany();
        const income = transactions
            .filter((t) => t.type === TransactionType.INCOME)
            .reduce((sum, t) => sum + Number(t.amount), 0);
        const expense = transactions
            .filter((t) => t.type === TransactionType.EXPENSE)
            .reduce((sum, t) => sum + Number(t.amount), 0);

        return {
            income,
            expense,
            balance: income - expense,
        };
    } catch (error) {
        console.error("Balance Summary Error:", error);
        return { income: 0, expense: 0, balance: 0 };
    }
}

export async function getCategoryDistribution() {
    try {
        const categories = await prisma.category.findMany({
            where: { type: TransactionType.EXPENSE },
            include: {
                transactions: true,
            },
        });

        const data = categories
            .map((cat) => ({
                name: cat.name,
                value: Number(cat.transactions.reduce((sum, t) => sum + Number(t.amount), 0)),
            }))
            .filter((d) => d.value > 0);

        return data;
    } catch (error) {
        console.error("Distribution Error:", error);
        return [];
    }
}
