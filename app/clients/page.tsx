import AdminLayout from "@/components/AdminLayout";
import dbConnect from "@/lib/mongodb";
import Client from "@/models/Client";
import { Users, Mail, Phone, Building2, MoreVertical, ArrowRight } from "lucide-react";
import Link from "next/link";

async function getClients() {
    await dbConnect();
    return JSON.parse(JSON.stringify(await Client.find({}).sort({ createdAt: -1 })));
}

export default async function ClientsPage() {
    const clients = await getClients();

    return (
        <AdminLayout>
            <div className="animate-fade-in">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="h1-luxe">Partners</h1>
                        <p className="subtitle">Curating your high-value business relationships with institutional-grade precision.</p>
                    </div>
                    <button className="btn-luxe btn-luxe-primary">
                        <Users size={20} />
                        <span>Onboard Client</span>
                    </button>
                </div>

                <div className="luxe-grid">
                    {clients.map((client: any) => (
                        <div key={client._id} className="luxe-card group">
                            <div className="flex justify-between items-start mb-8">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent flex items-center justify-center border border-primary/20 group-hover:border-primary/50 transition-all">
                                    <span className="text-2xl font-black text-primary">{client.name[0]}</span>
                                </div>
                                <button className="p-2 opacity-30 group-hover:opacity-100 hover:bg-white/5 rounded-full transition-all">
                                    <MoreVertical size={20} />
                                </button>
                            </div>

                            <div className="mb-8">
                                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                                    {client.name}
                                </h3>
                                <div className="flex items-center gap-2 text-xs font-bold text-muted uppercase tracking-widest">
                                    <Building2 size={13} className="text-primary/60" />
                                    {client.company}
                                </div>
                            </div>

                            <div className="space-y-4 pt-6 border-t border-white/5 mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-muted">
                                        <Mail size={16} />
                                    </div>
                                    <span className="text-sm font-semibold text-muted truncate">{client.email}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-muted">
                                        <Phone size={16} />
                                    </div>
                                    <span className="text-sm font-semibold text-muted">{client.phone || "N/A"}</span>
                                </div>
                            </div>

                            <Link href={`/clients/${client._id}`}>
                                <button className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/30 text-white font-extrabold transition-all group-hover:gap-4">
                                    <span>View Financials</span>
                                    <ArrowRight size={18} className="text-primary" />
                                </button>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </AdminLayout>
    );
}
