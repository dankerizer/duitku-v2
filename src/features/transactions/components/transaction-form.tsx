"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createTransaction } from "../actions/transaction-actions";
import { TransactionType } from "@prisma/client";
import { cn } from "@/lib/utils";
import { Wallet, TrendingUp, TrendingDown, Calendar as CalendarIcon, Tag, AlignLeft } from "lucide-react";

interface Category {
    id: string;
    name: string;
    type: TransactionType;
}

export function TransactionForm({ categories }: { categories: Category[] }) {
    const [loading, setLoading] = useState(false);
    const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
    const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);

    useEffect(() => {
        setFilteredCategories(categories.filter((c) => c.type === type));
    }, [type, categories]);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);

        const amount = formData.get("amount") as string;
        const categoryId = formData.get("categoryId") as string;
        const date = new Date(formData.get("date") as string);
        const description = formData.get("description") as string;

        const result = await createTransaction({
            type,
            amount: parseFloat(amount),
            categoryId,
            date,
            description,
        });

        if (result.success) {
            // In a real app we'd use toast.success()
            alert("Transaksi berhasil disimpan!");
            (e.target as HTMLFormElement).reset();
            setType(TransactionType.EXPENSE);
        } else {
            alert(result.error || "Gagal menyimpan transaksi");
        }
        setLoading(false);
    }

    return (
        <Card className="border-none shadow-2xl bg-card/50 backdrop-blur-sm overflow-hidden border border-border/50">
            <CardHeader className="bg-muted/30 pb-4">
                <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Wallet className="w-5 h-5" />
                    </div>
                    <CardTitle className="text-xl">Catat Transaksi</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Modern Segmented Control */}
                    <div className="relative p-1 bg-muted/50 rounded-xl grid grid-cols-2 gap-1 border border-border/50">
                        {/* Shifting Indicator Background */}
                        <div
                            className={cn(
                                "absolute inset-y-1 w-[calc(50%-4px)] bg-background rounded-lg shadow-sm transition-all duration-300 ease-in-out z-0",
                                type === TransactionType.EXPENSE ? "left-1" : "left-[calc(50%+1px)]"
                            )}
                        />

                        <button
                            type="button"
                            className={cn(
                                "relative z-10 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold transition-colors duration-200 rounded-lg",
                                type === TransactionType.EXPENSE
                                    ? "text-rose-600 dark:text-rose-400"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                            onClick={() => setType(TransactionType.EXPENSE)}
                        >
                            <TrendingDown className={cn("w-4 h-4 transition-transform", type === TransactionType.EXPENSE && "scale-110")} />
                            Pengeluaran
                        </button>

                        <button
                            type="button"
                            className={cn(
                                "relative z-10 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold transition-colors duration-200 rounded-lg",
                                type === TransactionType.INCOME
                                    ? "text-emerald-600 dark:text-emerald-400"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                            onClick={() => setType(TransactionType.INCOME)}
                        >
                            <TrendingUp className={cn("w-4 h-4 transition-transform", type === TransactionType.INCOME && "scale-110")} />
                            Pemasukan
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="amount" className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                <Wallet className="w-3 h-3" /> Nominal (Rp)
                            </Label>
                            <div className="relative group">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">Rp</span>
                                <Input
                                    id="amount"
                                    name="amount"
                                    type="number"
                                    placeholder="0"
                                    required
                                    className="pl-10 h-14 text-2xl font-black bg-muted/20 border-border/30 focus:border-primary/50 focus:ring-primary/20 transition-all rounded-xl"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="categoryId" className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                    <Tag className="w-3 h-3" /> Kategori
                                </Label>
                                <Select id="categoryId" name="categoryId" required className="h-11 bg-muted/20 rounded-xl border-border/30">
                                    <option value="">Pilih kategori</option>
                                    {filteredCategories.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.name}
                                        </option>
                                    ))}
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="date" className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                    <CalendarIcon className="w-3 h-3" /> Tanggal
                                </Label>
                                <Input
                                    id="date"
                                    name="date"
                                    type="date"
                                    required
                                    defaultValue={new Date().toISOString().split('T')[0]}
                                    className="h-11 bg-muted/20 rounded-xl border-border/30"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description" className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                <AlignLeft className="w-3 h-3" /> Catatan
                            </Label>
                            <Input
                                id="description"
                                name="description"
                                placeholder="Makan siang, bensin, dll"
                                className="h-11 bg-muted/20 rounded-xl border-border/30"
                            />
                        </div>
                    </div>

                    <Button
                        type="submit"
                        className={cn(
                            "w-full h-14 text-lg font-bold shadow-xl shadow-primary/20 transition-all active:scale-[0.98] rounded-2xl",
                            type === TransactionType.EXPENSE
                                ? "bg-rose-600 hover:bg-rose-700"
                                : "bg-emerald-600 hover:bg-emerald-700"
                        )}
                        disabled={loading}
                    >
                        {loading ? (
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Menyimpan...
                            </div>
                        ) : (
                            "Simpan Transaksi"
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
