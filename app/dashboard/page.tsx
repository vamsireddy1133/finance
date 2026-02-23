import AdminLayout from "@/components/AdminLayout";
import dbConnect from "@/lib/mongodb";
import Client from "@/models/Client";
import Invoice from "@/models/Invoice";
import {
    Users,
    DollarSign,
    Clock,
    AlertCircle,
    TrendingUp,
    ArrowUpRight,
    TrendingDown,
    Activity
} from "lucide-react";

async function getStats() {
    await dbConnect();

    const totalClients = await Client.countDocuments();
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const paidInvoices = await Invoice.find({ status: "Paid" });
    const pendingInvoices = await Invoice.find({ status: "Pending" });
    const overdueInvoices = await Invoice.find({ status: "Overdue" });

    const paidThisMonth = await Invoice.find({
        status: "Paid",
        paidAt: { $gte: startOfMonth }
    });

    const totalPaidThisMonth = paidThisMonth.reduce((acc, inv) => acc + inv.amount, 0);
    const totalPending = pendingInvoices.reduce((acc, inv) => acc + inv.amount, 0);
    const totalOverdue = overdueInvoices.reduce((acc, inv) => acc + inv.amount, 0);
    const totalEarnings = paidInvoices.reduce((acc, inv) => acc + inv.amount, 0);

    return {
        totalClients,
        totalPaidThisMonth,
        totalPending,
        totalOverdue,
        totalEarnings
    };
}

export default async function DashboardPage() {
    const stats = await getStats();

    const cards = [
        {
            label: "Gross Capital",
            value: `₹${stats.totalEarnings.toLocaleString('en-IN')}`,
            icon: DollarSign,
            color: "#8b5cf6",
            desc: "Total lifetime settled"
        },
        {
            label: "Monthly Yield",
            value: `₹${stats.totalPaidThisMonth.toLocaleString('en-IN')}`,
            icon: TrendingUp,
            color: "#10b981",
            desc: "Settled this cycle"
        },
        {
            label: "Deferred Pay",
            value: `₹${stats.totalPending.toLocaleString('en-IN')}`,
            icon: Clock,
            color: "#f59e0b",
            desc: "Outstanding projection"
        },
        {
            label: "Risk Factor",
            value: `₹${stats.totalOverdue.toLocaleString('en-IN')}`,
            icon: AlertCircle,
            color: "#ef4444",
            desc: "Past due maturities"
        },
        {
            label: "Operational Base",
            value: stats.totalClients,
            icon: Activity,
            color: "#3b82f6",
            desc: "Active client accounts"
        },
    ];

    return (
        <AdminLayout>
            <div className="space-y-16 animate-fade-in">
                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-gradient">Financial Hub</h1>
                        <p className="text-muted mt-2 font-medium tracking-wide">Synthesizing real-time fiscal intelligence and asset maturity.</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 font-bold transition-all">
                            Export Ledger
                        </button>
                        <button className="btn-premium">
                            Intelligence Report
                        </button>
                    </div>
                </div>

                <div className="main-grid">
                    {cards.map((card, i) => {
                        const Icon = card.icon;
                        return (
                            <div key={i} className="glass-card p-10 flex flex-col justify-between min-h-[240px]">
                                <div className="flex justify-between items-start">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex-center border border-white/5">
                                        <Icon color={card.color} size={28} />
                                    </div>
                                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-muted opacity-40">Live Sync</div>
                                </div>

                                <div className="space-y-1">
                                    <p className="text-xs font-black uppercase tracking-[0.15em] text-muted">{card.label}</p>
                                    <p className="text-3xl font-black text-white tracking-tighter tabular-nums">{card.value}</p>
                                    <p className="text-xs font-semibold text-muted opacity-60 pt-2">{card.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="glass-card p-12 border-dashed border-primary/20 bg-primary/5">
                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 rounded-full bg-primary/10 flex-center">
                            <TrendingUp size={40} className="text-primary" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-white">Advanced Yield Projection</h2>
                            <p className="text-muted font-medium mt-1 italic">Our AI is modeling your Q3 revenue matrix based on current deferment patterns. High-fidelity visualization arriving soon.</p>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
