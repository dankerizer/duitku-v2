import { getTransactions } from "@/features/transactions/actions/transaction-actions";
import { TransactionTable } from "@/features/transactions/components/transaction-table";
import { TransactionType } from "@prisma/client";
import Link from "next/link";

export default async function TransactionsPage(props: {
    searchParams: Promise<{ type?: string }>;
}) {
    const searchParams = await props.searchParams;
    const typeFilter = searchParams.type as TransactionType | undefined;
    const transactions = await getTransactions(50, typeFilter);

    return (
        <div className="flex min-h-screen flex-col bg-background font-sans">
            <main className="flex-1 container mx-auto py-10 px-4 space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <section className="space-y-1">
                        <h1 className="text-3xl font-bold tracking-tight">Riwayat Transaksi</h1>
                        <p className="text-muted-foreground">Kelola dan tinjau semua aktivitas keuangan Anda.</p>
                    </section>

                    <div className="flex items-center gap-2 bg-muted p-1 rounded-xl">
                        <Link
                            href="/transactions"
                            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${!typeFilter ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            Semua
                        </Link>
                        <Link
                            href="/transactions?type=INCOME"
                            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${typeFilter === 'INCOME' ? 'bg-background shadow-sm text-emerald-600' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            Pemasukan
                        </Link>
                        <Link
                            href="/transactions?type=EXPENSE"
                            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${typeFilter === 'EXPENSE' ? 'bg-background shadow-sm text-rose-600' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            Pengeluaran
                        </Link>
                    </div>
                </div>

                <TransactionTable transactions={transactions as any} />
            </main>
        </div>
    );
}
