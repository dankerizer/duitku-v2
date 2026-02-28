"use client"
import { formatCurrency } from "@/lib/utils";
import { Transaction, Category } from "@prisma/client";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteTransaction } from "../actions/transaction-actions";

interface TransactionWithCategory extends Transaction {
    category: Category;
}

export function TransactionTable({ transactions }: { transactions: TransactionWithCategory[] }) {
    const handleDelete = async (id: string) => {
        if (confirm("Apakah Anda yakin ingin menghapus transaksi ini?")) {
            await deleteTransaction(id);
        }
    };

    return (
        <div className="rounded-2xl border bg-card overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                        <tr>
                            <th className="px-6 py-4">Tanggal</th>
                            <th className="px-6 py-4">Kategori</th>
                            <th className="px-6 py-4">Keterangan</th>
                            <th className="px-6 py-4 text-right">Nominal</th>
                            <th className="px-6 py-4 text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {transactions.length > 0 ? (
                            transactions.map((t) => (
                                <tr key={t.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {new Date(t.date).toLocaleDateString("id-ID", {
                                            day: "2-digit",
                                            month: "long",
                                            year: "numeric",
                                        })}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                                            {t.category.name}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-muted-foreground truncate max-w-[200px]">
                                        {t.description || "-"}
                                    </td>
                                    <td className={`px-6 py-4 text-right font-bold ${t.type === "INCOME" ? "text-emerald-600" : "text-rose-600"}`}>
                                        {t.type === "INCOME" ? "+" : "-"} {formatCurrency(Number(t.amount))}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-muted-foreground hover:text-destructive transition-colors"
                                            onClick={() => handleDelete(t.id)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground italic">
                                    Tidak ada transaksi yang ditemukan.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
