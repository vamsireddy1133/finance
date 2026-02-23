import { NextResponse } from "next/server";
import { seed } from "@/lib/seed";

export async function GET() {
    try {
        await seed();
        return NextResponse.json({ message: "Seeded successfully" });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
