import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

interface DashboardSummaryProps {
    balance: number;
    income: number;
    expense: number;
}

export function DashboardSummary({ balance, income, expense }: DashboardSummaryProps) {
    return (
        <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-slate-900 text-white border-none shadow-xl transition-all hover:scale-[1.02]">
                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-sm font-medium text-slate-400">Total Saldo</CardTitle>
                    <Wallet className="w-4 h-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold tracking-tight">{formatCurrency(balance)}</div>
                    <p className="text-xs text-slate-500 mt-1">Saldo tersedia saat ini</p>
                </CardContent>
            </Card>

            <Card className="transition-all hover:scale-[1.02] dark:bg-slate-900 dark:border-slate-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Pemasukan</CardTitle>
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-500 tracking-tight">
                        {formatCurrency(income)}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Total pendapatan bulan ini</p>
                </CardContent>
            </Card>

            <Card className="transition-all hover:scale-[1.02] dark:bg-slate-900 dark:border-slate-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Pengeluaran</CardTitle>
                    <TrendingDown className="w-4 h-4 text-rose-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-rose-600 dark:text-rose-500 tracking-tight">
                        {formatCurrency(expense)}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Total pengeluaran bulan ini</p>
                </CardContent>
            </Card>
        </div>
    );
}
