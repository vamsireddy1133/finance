import dbConnect from "@/lib/mongodb";
import Client from "@/models/Client";
import Invoice from "@/models/Invoice";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function seed() {
    await dbConnect();

    // 1. Create admin user
    const adminEmail = "admin@neumog.com";
    const existingUser = await User.findOne({ email: adminEmail });
    if (!existingUser) {
        const hashedPassword = await bcrypt.hash("admin123", 10);
        await User.create({
            email: adminEmail,
            password: hashedPassword,
            name: "Admin User",
        });
    }

    // Clear existing dummy data before re-seeding if needed
    await Client.deleteMany({});
    await Invoice.deleteMany({});

    // 2. a1care hospital
    const hospital = await Client.create({
        name: "A1Care Hospital",
        email: "billing@a1care.com",
        company: "A1Care Group",
        phone: "891 951 6332"
    });

    // Payments received for A1Care Apps (Total 6.5L = 650,000)
    const a1Payments = [30000, 60000, 60000, 80000, 50000];
    for (const amount of a1Payments) {
        await Invoice.create({
            clientId: hospital._id,
            amount: amount,
            status: "Paid",
            dueDate: new Date(),
            paidAt: new Date()
        });
    }
    // Remaining for Apps (650,000 - 280,000 = 370,000)
    await Invoice.create({
        clientId: hospital._id,
        amount: 370000,
        status: "Pending",
        dueDate: new Date(Date.now() + 86400000 * 30) // Due in 30 days
    });

    // 3. a1care digital marketing
    const dmPayments = [13000, 13000, 13000];
    for (const amount of dmPayments) {
        await Invoice.create({
            clientId: hospital._id, // Same group
            amount: amount,
            status: "Paid",
            dueDate: new Date(),
            paidAt: new Date()
        });
    }

    // 4. kavanent identity (Total 1.5L = 150,000)
    const kavanent = await Client.create({
        name: "Kavanent Identity",
        email: "contact@kavanent.com",
        company: "Kavanent",
        phone: "987 654 3210"
    });
    await Invoice.create({
        clientId: kavanent._id,
        amount: 40000,
        status: "Paid",
        dueDate: new Date(),
        paidAt: new Date()
    });
    await Invoice.create({
        clientId: kavanent._id,
        amount: 110000,
        status: "Pending",
        dueDate: new Date(Date.now() + 86400000 * 15)
    });

    // 5. solarhouses (Total 10k = 10,000)
    const solar = await Client.create({
        name: "SolarHouses",
        email: "info@solarhouses.com",
        company: "SolarHouses",
        phone: "912 345 6789"
    });
    await Invoice.create({
        clientId: solar._id,
        amount: 5000,
        status: "Paid",
        dueDate: new Date(),
        paidAt: new Date()
    });
    await Invoice.create({
        clientId: solar._id,
        amount: 5000,
        status: "Pending",
        dueDate: new Date()
    });

    // 6. Saibab Furniture (8k renewal)
    const furniture = await Client.create({
        name: "Saibab Furniture",
        email: "contact@saibab.com",
        company: "Saibab Furniture",
        phone: "888 777 6665"
    });
    await Invoice.create({
        clientId: furniture._id,
        amount: 8000,
        status: "Overdue", // Renewal usually means it was due
        dueDate: new Date(Date.now() - 86400000 * 5)
    });

    // 7. Velugu Creations (5k pending)
    const velugu = await Client.create({
        name: "Velugu Creations",
        email: "art@velugu.com",
        company: "Velugu Creations",
        phone: "777 888 9991"
    });
    await Invoice.create({
        clientId: velugu._id,
        amount: 5000,
        status: "Pending",
        dueDate: new Date()
    });

    // 8. 3 Premium Projects (Unique names, varied budgets, mixed status)

    // Project 1: Blue Horizon Estate (Total 9.5L - Mixed status)
    const estate = await Client.create({
        name: "Blue Horizon Estate",
        email: "finance@bluehorizon.com",
        company: "Blue Horizon Realty",
        phone: "944 555 1234"
    });
    await Invoice.create({
        clientId: estate._id,
        amount: 600000,
        status: "Paid",
        dueDate: new Date(),
        paidAt: new Date()
    });
    await Invoice.create({
        clientId: estate._id,
        amount: 350000,
        status: "Pending",
        dueDate: new Date(Date.now() + 86400000 * 20)
    });

    // Project 2: Zenith Tech Hub (Total 11.5L - Fully Pending)
    const zenith = await Client.create({
        name: "Zenith Tech Hub",
        email: "accounts@zenithtech.io",
        company: "Zenith Solutions",
        phone: "900 111 2223"
    });
    await Invoice.create({
        clientId: zenith._id,
        amount: 1150000,
        status: "Pending",
        dueDate: new Date(Date.now() + 86400000 * 45)
    });

    // Project 3: Crimson Retail Mall (Total 9.5L - Mixed status)
    const crimson = await Client.create({
        name: "Crimson Retail Mall",
        email: "manager@crimson.com",
        company: "Crimson Developments",
        phone: "999 000 1112"
    });
    await Invoice.create({
        clientId: crimson._id,
        amount: 500000,
        status: "Paid",
        dueDate: new Date(),
        paidAt: new Date()
    });
    await Invoice.create({
        clientId: crimson._id,
        amount: 450000,
        status: "Pending",
        dueDate: new Date(Date.now() + 86400000 * 60)
    });

    console.log("Database seeded with updated phone numbers and real business data");
}
