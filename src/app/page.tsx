import Link from "next/link";

import { DashboardSummary } from "@/features/dashboard/components/dashboard-summary";
import { TransactionForm } from "@/features/transactions/components/transaction-form";
import { ExpenseChart } from "@/features/reports/components/expense-chart";
import { getBalanceSummary, getTransactions, getCategoryDistribution } from "@/features/transactions/actions/transaction-actions";
import { seedCategories, ensureDefaultUser } from "@/lib/seed";
import { prisma } from "@/lib/prisma-client";

export default async function Home() {
  const summary = await getBalanceSummary();
  const recentTransactions = await getTransactions(5);
  const categories = await prisma.category.findMany();
  const chartData = await getCategoryDistribution();

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans transition-colors duration-300">
      <main className="flex-1 container mx-auto py-10 px-4 space-y-10">
        <section className="space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground">
            Ringkasan Keuangan
          </h1>
          <p className="text-muted-foreground text-lg">
            Pantau arus kas Anda secara real-time.
          </p>
        </section>

        <DashboardSummary
          balance={summary.balance}
          income={summary.income}
          expense={summary.expense}
        />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold tracking-tight">Transaksi Terakhir</h2>
                <Link href="/transactions" className="text-sm font-medium text-primary hover:underline">
                  Lihat Semua
                </Link>
              </div>

              <div className="rounded-2xl border bg-card p-2 shadow-sm">
                {recentTransactions.length > 0 ? (
                  <div className="divide-y">
                    {recentTransactions.map((t) => (
                      <div key={t.id} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors rounded-xl">
                        <div className="flex flex-col">
                          <span className="font-semibold">{t.category.name}</span>
                          <span className="text-xs text-muted-foreground">{new Date(t.date).toLocaleDateString('id-ID')}</span>
                        </div>
                        <span className={`font-bold ${t.type === 'INCOME' ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {t.type === 'INCOME' ? '+' : '-'} {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Number(t.amount))}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                    <p>Belum ada transaksi.</p>
                    <p className="text-xs mt-1">Mulai catat transaksi pertama Anda!</p>
                  </div>
                )}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold tracking-tight">Distribusi Pengeluaran</h2>
              <ExpenseChart data={chartData} />
            </section>
          </div>

          <div className="space-y-8">
            <TransactionForm categories={categories} />
          </div>
        </div>
      </main>
    </div>
  );
}