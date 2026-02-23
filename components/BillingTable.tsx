"use client";

import { useState } from "react";
import {
    CheckCircle2,
    Clock,
    AlertTriangle,
    Trash2,
    Check,
    RotateCcw,
    Loader2,
    MoreVertical
} from "lucide-react";
import { useRouter } from "next/navigation";

interface Invoice {
    _id: string;
    amount: number;
    status: string;
    createdAt: string;
}

export default function BillingTable({ initialInvoices }: { initialInvoices: Invoice[] }) {
    const [invoices, setInvoices] = useState(initialInvoices);
    const [loadingId, setLoadingId] = useState<string | null>(null);
    const router = useRouter();

    const handleStatusUpdate = async (id: string, newStatus: string) => {
        setLoadingId(id);
        try {
            const res = await fetch(`/api/invoices/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus }),
            });

            if (res.ok) {
                const updatedInvoice = await res.json();
                setInvoices(invoices.map(inv => inv._id === id ? updatedInvoice : inv));
                router.refresh();
            }
        } catch (err) {
            console.error("Failed to update status", err);
        } finally {
            setLoadingId(null);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this invoice?")) return;

        setLoadingId(id);
        try {
            const res = await fetch(`/api/invoices/${id}`, {
                method: "DELETE",
            });

            if (res.ok) {
                setInvoices(invoices.filter(inv => inv._id !== id));
                router.refresh();
            }
        } catch (err) {
            console.error("Failed to delete invoice", err);
        } finally {
            setLoadingId(null);
        }
    };

    return (
        <div className="overflow-x-auto">
            <table className="premium-table">
                <thead>
                    <tr>
                        <th>Date Issued</th>
                        <th>Hash ID</th>
                        <th>Net Amount</th>
                        <th>Execution Status</th>
                        <th style={{ textAlign: "right" }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {invoices.length > 0 ? (
                        invoices.map((inv) => {
                            const isLoading = loadingId === inv._id;

                            return (
                                <tr key={inv._id}>
                                    <td>
                                        <span className="text-white font-semibold">
                                            {new Date(inv.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                        </span>
                                    </td>
                                    <td><span className="font-mono text-xs font-bold text-muted bg-white/5 px-2 py-1 rounded">#{inv._id.slice(-6).toUpperCase()}</span></td>
                                    <td>
                                        <span className="text-xl font-black text-white">
                                            ₹{inv.amount.toLocaleString('en-IN')}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={`status-pill ${inv.status === 'Paid' ? 'status-paid' : 'status-pending'}`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="flex justify-end gap-3">
                                            {inv.status !== "Paid" ? (
                                                <button
                                                    onClick={() => handleStatusUpdate(inv._id, "Paid")}
                                                    disabled={isLoading}
                                                    className="w-10 h-10 flex-center bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white rounded-xl transition-all"
                                                >
                                                    {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Check size={18} />}
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleStatusUpdate(inv._id, "Pending")}
                                                    disabled={isLoading}
                                                    className="w-10 h-10 flex-center bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-white rounded-xl transition-all"
                                                >
                                                    {isLoading ? <Loader2 size={16} className="animate-spin" /> : <RotateCcw size={18} />}
                                                </button>
                                            )}

                                            <button
                                                onClick={() => handleDelete(inv._id)}
                                                disabled={isLoading}
                                                className="w-10 h-10 flex-center bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all"
                                            >
                                                {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={18} />}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })
                    ) : (
                        <tr>
                            <td colSpan={5} className="text-center py-20 text-muted font-bold italic opacity-30">Null Billing Records</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
