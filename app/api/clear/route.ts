import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Client from "@/models/Client";
import Invoice from "@/models/Invoice";

export async function GET() {
    try {
        await dbConnect();

        // Remove all clients and invoices but keep the user
        await Client.deleteMany({});
        await Invoice.deleteMany({});

        return NextResponse.json({ message: "Dummy data removed successfully (Clients and Invoices cleared)" });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
