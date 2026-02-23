import AdminLayout from "@/components/AdminLayout";
import dbConnect from "@/lib/mongodb";
import Client from "@/models/Client";
import Invoice from "@/models/Invoice";
import {
    Mail,
    Phone,
    Building2,
    ArrowLeft,
    TrendingUp,
    CreditCard,
    Target,
    ShieldCheck,
    Activity
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import BillingTable from "@/components/BillingTable";

async function getClientData(id: string) {
    await dbConnect();
    const client = await Client.findById(id);
    if (!client) return null;

    const invoices = await Invoice.find({ clientId: id }).sort({ createdAt: -1 });

    return {
        client: JSON.parse(JSON.stringify(client)),
        invoices: JSON.parse(JSON.stringify(invoices)),
    };
}

export default async function ClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const data = await getClientData(id);

    if (!data) {
        notFound();
    }

    const { client, invoices } = data;

    const totalBilled = invoices.reduce((acc: number, inv: any) => acc + inv.amount, 0);
    const totalPaid = invoices.filter((inv: any) => inv.status === 'Paid').reduce((acc: number, inv: any) => acc + inv.amount, 0);
    const totalPending = invoices.filter((inv: any) => inv.status === 'Pending').reduce((acc: number, inv: any) => acc + inv.amount, 0);

    return (
        <AdminLayout>
            <div className="animate-fade-in space-y-16">
                {/* Header Section */}
                <div className="flex items-center gap-8 mb-6">
                    <Link href="/clients" className="btn-luxe btn-luxe-outline p-4 rounded-xl">
                        <ArrowLeft size={24} />
                    </Link>
                    <div className="space-y-1">
                        <h1 className="h1-luxe">{client.name}</h1>
                        <div className="flex items-center gap-3 text-primary font-bold uppercase tracking-[0.2em] text-[10px]">
                            <Building2 size={12} />
                            {client.company}
                        </div>
                    </div>
                </div>

                {/* Financial Performance KPI Cards */}
                <div className="grid grid-cols-3 gap-8">
                    <div className="luxe-card border-l-4 border-l-primary/50">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex-center text-primary">
                                <Target size={20} />
                            </div>
                            <p className="text-xs font-black uppercase tracking-widest text-muted">Total Commitment</p>
                        </div>
                        <p className="text-3xl font-black text-white tracking-tighter tabular-nums">₹{totalBilled.toLocaleString('en-IN')}</p>
                    </div>

                    <div className="luxe-card border-l-4 border-l-emerald-500/50">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex-center text-emerald-500">
                                <ShieldCheck size={20} />
                            </div>
                            <p className="text-xs font-black uppercase tracking-widest text-muted">Settled Assets</p>
                        </div>
                        <p className="text-3xl font-black text-white tracking-tighter tabular-nums">₹{totalPaid.toLocaleString('en-IN')}</p>
                    </div>

                    <div className="luxe-card border-l-4 border-l-amber-500/50">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex-center text-amber-500">
                                <Activity size={20} />
                            </div>
                            <p className="text-xs font-black uppercase tracking-widest text-muted">Maturity Pending</p>
                        </div>
                        <p className="text-3xl font-black text-white tracking-tighter tabular-nums">₹{totalPending.toLocaleString('en-IN')}</p>
                    </div>
                </div>

                <div className="grid-cols-detail">
                    {/* Main Billing Ledger */}
                    <div className="space-y-10">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-4">
                                <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                                <h2 className="text-2xl font-black text-white tracking-tight uppercase">Billing Ledger</h2>
                            </div>
                            <div className="text-[10px] font-black text-muted bg-white/5 py-1.5 px-4 rounded-full border border-white/5 tracking-widest">
                                {invoices.length} SECURE RECORDS
                            </div>
                        </div>

                        <div className="table-container">
                            <BillingTable initialInvoices={invoices} />
                        </div>
                    </div>

                    {/* Contact High-Level Context */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-6 bg-white/20 rounded-full"></div>
                            <h2 className="text-xl font-black text-white tracking-tight uppercase">Contact Node</h2>
                        </div>

                        <div className="luxe-card space-y-8">
                            <div>
                                <p className="text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-4">Secure Network Edge</p>
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex-center text-primary">
                                        <Mail size={18} />
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <p className="text-[10px] font-bold text-muted uppercase">Primary Email</p>
                                        <p className="text-sm font-bold text-white truncate">{client.email}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex-center text-primary">
                                        <Phone size={18} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-[10px] font-bold text-muted uppercase">Operational Line</p>
                                        <p className="text-sm font-bold text-white">{client.phone || "Not Verified"}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex-center text-primary">
                                        <Building2 size={18} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-[10px] font-bold text-muted uppercase">Consolidated Group</p>
                                        <p className="text-sm font-bold text-white">{client.company}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">
                                <button className="w-full btn-luxe btn-luxe-outline justify-center py-4 text-xs font-black uppercase tracking-widest border-dashed opacity-50 cursor-not-allowed">
                                    Edit Profile Node
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
