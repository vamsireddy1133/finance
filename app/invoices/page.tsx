import AdminLayout from "@/components/AdminLayout";
import dbConnect from "@/lib/mongodb";
import Invoice from "@/models/Invoice";
import Client from "@/models/Client";
import { FileText, Calendar, MoreVertical, CheckCircle2, Clock, AlertTriangle } from "lucide-react";

async function getInvoices() {
    await dbConnect();
    const invoices = await Invoice.find({}).populate("clientId").sort({ createdAt: -1 });
    return JSON.parse(JSON.stringify(invoices));
}

export default async function InvoicesPage() {
    const invoices = await getInvoices();

    const getStatusMeta = (status: string) => {
        switch (status) {
            case "Paid":
                return { class: "badge-success", icon: <CheckCircle2 size={14} /> };
            case "Pending":
                return { class: "badge-warning", icon: <Clock size={14} /> };
            case "Overdue":
                return { class: "badge-error", icon: <AlertTriangle size={14} /> };
            default:
                return { class: "", icon: null };
        }
    };

    return (
        <AdminLayout>
            <div className="bg-glow"></div>
            <div className="space-y-8 animate-fade-in">
                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-bold">Invoices</h1>
                        <p className="text-muted mt-1">Efficiently track and manage your business billings.</p>
                    </div>
                    <button className="btn btn-primary">
                        <FileText size={18} />
                        Create Invoice
                    </button>
                </div>

                <div className="table-container shadow-2xl">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th>Invoice ID</th>
                                <th>Client</th>
                                <th>Amount</th>
                                <th>Due Date</th>
                                <th>Status</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoices.map((invoice: any) => {
                                const meta = getStatusMeta(invoice.status);
                                return (
                                    <tr key={invoice._id}>
                                        <td>
                                            <span className="font-mono text-xs text-muted">
                                                INV-{invoice._id.slice(-6).toUpperCase()}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="font-semibold text-white">
                                                {invoice.clientId?.name || "Unknown"}
                                            </div>
                                            <div className="text-xs text-muted mt-0.5">
                                                {invoice.clientId?.company || "No Company"}
                                            </div>
                                        </td>
                                        <td>
                                            <span className="text-lg font-extrabold text-white">
                                                ₹{invoice.amount.toLocaleString('en-IN')}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="text-muted text-sm font-medium">
                                                {new Date(invoice.dueDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`badge ${meta.class}`}>
                                                {meta.icon}
                                                {invoice.status}
                                            </span>
                                        </td>
                                        <td style={{ textAlign: 'right' }}>
                                            <button className="p-2 hover:bg-white/5 rounded-lg text-muted hover:text-white transition-colors">
                                                <MoreVertical size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
