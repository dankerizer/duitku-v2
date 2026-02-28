import { getCategoryDistribution, getBalanceSummary } from "@/features/transactions/actions/transaction-actions";
import { ExpenseChart } from "@/features/reports/components/expense-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

export default async function ReportsPage() {
    const chartData = await getCategoryDistribution();
    const summary = await getBalanceSummary();

    return (
        <div className="flex min-h-screen flex-col bg-background font-sans">
            <main className="flex-1 container mx-auto py-10 px-4 space-y-10">
                <section className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight">Laporan Keuangan</h1>
                    <p className="text-muted-foreground">Analisis mendalam mengenai pengeluaran Anda.</p>
                </section>

                <div className="grid gap-8 md:grid-cols-2">
                    <Card className="dark:bg-slate-900 border-none shadow-lg">
                        <CardHeader>
                            <CardTitle>Ringkasan Statistik</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex justify-between items-end border-b pb-4">
                                <span className="text-muted-foreground">Rata-rata Pengeluaran</span>
                                <span className="text-xl font-bold">{formatCurrency(summary.expense / 30)} <span className="text-xs font-normal text-muted-foreground">/ hari</span></span>
                            </div>
                            <div className="flex justify-between items-end border-b pb-4">
                                <span className="text-muted-foreground">Saldo Akhir</span>
                                <span className={`text-xl font-bold ${summary.balance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                    {formatCurrency(summary.balance)}
                                </span>
                            </div>
                            <div className="pt-4">
                                <p className="text-sm text-muted-foreground italic">
                                    * Statistik dihitung berdasarkan data transaksi yang tersedia dalam 30 hari terakhir.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <ExpenseChart data={chartData} />
                </div>
            </main>
        </div>
    );
}
