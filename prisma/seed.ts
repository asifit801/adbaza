import { config as loadEnv } from "dotenv";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

// neon env pull / neon deploy write into .env.local
loadEnv({ path: [".env.local", ".env"] });

const prisma = new PrismaClient();

const sellers = [
  { name: "Ali Raza", email: "ali@adbaza.demo", phone: "03001234567" },
  { name: "Sana Malik", email: "sana@adbaza.demo", phone: "03219876543" },
  { name: "Hassan Iqbal", email: "hassan@adbaza.demo", phone: "03335551234" },
  { name: "Ayesha Khan", email: "ayesha@adbaza.demo", phone: "03112223344" },
];

type SeedListing = {
  title: string;
  description: string;
  pricePkr: number;
  category: string;
  area: string;
  phone: string;
  whatsapp?: string;
  images: string[];
  sellerEmail: string;
  daysAgo?: number;
};

const listings: SeedListing[] = [
  {
    title: "2 Bed Flat near Commercial Market",
    description:
      "Bright 2-bed apartment on 2nd floor, recently painted. Separate kitchen, balcony facing park. Walking distance to Commercial Market. Family preferred.",
    pricePkr: 4500000,
    category: "property",
    area: "Satellite Town",
    phone: "03001234567",
    whatsapp: "03001234567",
    images: ["/uploads/seed/property-1.svg"],
    sellerEmail: "ali@adbaza.demo",
    daysAgo: 1,
  },
  {
    title: "5 Marla House in Bahria Phase 8",
    description:
      "Corner 5-marla house, 3 beds, 2 baths, car porch. Gated society. Ready to move. Serious buyers only.",
    pricePkr: 18500000,
    category: "property",
    area: "Bahria Town",
    phone: "03219876543",
    whatsapp: "03219876543",
    images: ["/uploads/seed/property-2.svg"],
    sellerEmail: "sana@adbaza.demo",
    daysAgo: 2,
  },
  {
    title: "Plot for Sale — Gulraiz Block C",
    description:
      "7 marla residential plot, clear papers, boundary wall. Quiet street near park. Price slightly negotiable.",
    pricePkr: 7200000,
    category: "property",
    area: "Gulraiz",
    phone: "03335551234",
    images: ["/uploads/seed/property-3.svg"],
    sellerEmail: "hassan@adbaza.demo",
    daysAgo: 4,
  },
  {
    title: "Studio Apartment Askari XIV",
    description:
      "Furnished studio, ideal for officers/students. Includes fridge and AC. Monthly rent option also available — ask.",
    pricePkr: 2800000,
    category: "property",
    area: "Askari",
    phone: "03112223344",
    whatsapp: "03112223344",
    images: ["/uploads/seed/property-4.svg"],
    sellerEmail: "ayesha@adbaza.demo",
    daysAgo: 5,
  },
  {
    title: "Shop for Rent — Saddar Road",
    description:
      "Ground-floor shop, 12x20, high footfall. Suitable for mobile / garments. Advance + monthly rent.",
    pricePkr: 90000,
    category: "property",
    area: "Saddar",
    phone: "03001234567",
    images: ["/uploads/seed/property-5.svg"],
    sellerEmail: "ali@adbaza.demo",
    daysAgo: 6,
  },
  {
    title: "iPhone 13 128GB — Box Pack Condition",
    description:
      "Battery health 89%, no marks, Face ID working. With original box and cable. PTA approved.",
    pricePkr: 145000,
    category: "phones",
    area: "DHA",
    phone: "03219876543",
    whatsapp: "03219876543",
    images: ["/uploads/seed/phone-1.svg"],
    sellerEmail: "sana@adbaza.demo",
    daysAgo: 0,
  },
  {
    title: "Samsung Galaxy A54 5G",
    description:
      "Excellent condition, dual SIM, 256GB. Used carefully for 8 months. Charger included.",
    pricePkr: 78000,
    category: "phones",
    area: "Chaklala",
    phone: "03335551234",
    whatsapp: "03335551234",
    images: ["/uploads/seed/phone-2.svg"],
    sellerEmail: "hassan@adbaza.demo",
    daysAgo: 1,
  },
  {
    title: "Xiaomi Redmi Note 12 Pro",
    description:
      "Fresh condition, 8/256, all accessories. Screen protector on since day one.",
    pricePkr: 52000,
    category: "phones",
    area: "Westridge",
    phone: "03112223344",
    images: ["/uploads/seed/phone-3.svg"],
    sellerEmail: "ayesha@adbaza.demo",
    daysAgo: 3,
  },
  {
    title: "Vivo Y36 — Almost New",
    description:
      "Bought last month, selling due to upgrade. Warranty card available. Meet at Commercial Market.",
    pricePkr: 42000,
    category: "phones",
    area: "Commercial Market",
    phone: "03001234567",
    whatsapp: "03001234567",
    images: ["/uploads/seed/phone-4.svg"],
    sellerEmail: "ali@adbaza.demo",
    daysAgo: 2,
  },
  {
    title: "Infinix Hot 40 — Budget King",
    description:
      "Big battery, smooth for daily use. Minor scratch on back. Negotiable for cash deal.",
    pricePkr: 28000,
    category: "phones",
    area: "Raja Bazaar",
    phone: "03219876543",
    images: ["/uploads/seed/phone-5.svg"],
    sellerEmail: "sana@adbaza.demo",
    daysAgo: 7,
  },
  {
    title: "Solid Wood Dining Table (6 Seater)",
    description:
      "Sheesham dining set with 6 chairs. Strong frame, polished finish. Pickup from Satellite Town.",
    pricePkr: 65000,
    category: "furniture",
    area: "Satellite Town",
    phone: "03335551234",
    whatsapp: "03335551234",
    images: ["/uploads/seed/furniture-1.svg"],
    sellerEmail: "hassan@adbaza.demo",
    daysAgo: 1,
  },
  {
    title: "L-Shape Sofa Set — Grey Fabric",
    description:
      "Comfortable L-sofa, barely used. Covers washable. Selling due to moving house.",
    pricePkr: 48000,
    category: "furniture",
    area: "Bahria Town",
    phone: "03112223344",
    whatsapp: "03112223344",
    images: ["/uploads/seed/furniture-2.svg"],
    sellerEmail: "ayesha@adbaza.demo",
    daysAgo: 2,
  },
  {
    title: "King Size Bed with Side Tables",
    description:
      "Complete bedroom set: bed, 2 side tables, mattress optional. Clean and sturdy.",
    pricePkr: 55000,
    category: "furniture",
    area: "DHA",
    phone: "03001234567",
    images: ["/uploads/seed/furniture-3.svg"],
    sellerEmail: "ali@adbaza.demo",
    daysAgo: 4,
  },
  {
    title: "Office Desk + Chair Combo",
    description:
      "Study/office desk with drawers and ergonomic chair. Perfect for WFH setup.",
    pricePkr: 18000,
    category: "furniture",
    area: "Committee Chowk",
    phone: "03219876543",
    whatsapp: "03219876543",
    images: ["/uploads/seed/furniture-4.svg"],
    sellerEmail: "sana@adbaza.demo",
    daysAgo: 5,
  },
  {
    title: "Wardrobe 3-Door — Moving Sale",
    description:
      "Spacious wardrobe with mirror door. Some wear on edges, still solid. Cash & carry.",
    pricePkr: 22000,
    category: "furniture",
    area: "Morgah",
    phone: "03335551234",
    images: ["/uploads/seed/furniture-5.svg"],
    sellerEmail: "hassan@adbaza.demo",
    daysAgo: 8,
  },
  {
    title: "Honda CG 125 2022 — Company Condition",
    description:
      "Low mileage, original papers, recently serviced. Ideal city bike. Test ride available.",
    pricePkr: 185000,
    category: "bikes",
    area: "Saddar",
    phone: "03112223344",
    whatsapp: "03112223344",
    images: ["/uploads/seed/bike-1.svg"],
    sellerEmail: "ayesha@adbaza.demo",
    daysAgo: 0,
  },
  {
    title: "Yamaha YBR 125 G — Fresh Token",
    description:
      "Token paid, engine smooth, new tyre front. Selling to upgrade to 150cc.",
    pricePkr: 210000,
    category: "bikes",
    area: "Chaklala",
    phone: "03001234567",
    whatsapp: "03001234567",
    images: ["/uploads/seed/bike-2.svg"],
    sellerEmail: "ali@adbaza.demo",
    daysAgo: 2,
  },
  {
    title: "Suzuki GD 110S — Ladies Bike",
    description:
      "Well maintained, used by lady rider. Includes helmet. Price fixed for quick sale.",
    pricePkr: 165000,
    category: "bikes",
    area: "Westridge",
    phone: "03219876543",
    images: ["/uploads/seed/bike-3.svg"],
    sellerEmail: "sana@adbaza.demo",
    daysAgo: 3,
  },
  {
    title: "Honda CD 70 2019",
    description:
      "Reliable daily commute bike. Average condition, engine ok. Papers clear.",
    pricePkr: 78000,
    category: "bikes",
    area: "Raja Bazaar",
    phone: "03335551234",
    whatsapp: "03335551234",
    images: ["/uploads/seed/bike-4.svg"],
    sellerEmail: "hassan@adbaza.demo",
    daysAgo: 6,
  },
  {
    title: "United US 70 — Student Deal",
    description:
      "Economical bike for campus. Minor dents, runs fine. Meet near College Road.",
    pricePkr: 62000,
    category: "bikes",
    area: "Satellite Town",
    phone: "03112223344",
    images: ["/uploads/seed/bike-5.svg"],
    sellerEmail: "ayesha@adbaza.demo",
    daysAgo: 9,
  },
  {
    title: "Sales Associate — Mobile Shop Saddar",
    description:
      "Looking for energetic sales associate for mobile accessories shop. Full-time, evening shifts. Experience preferred but not required.",
    pricePkr: 35000,
    category: "jobs",
    area: "Saddar",
    phone: "03001234567",
    whatsapp: "03001234567",
    images: ["/uploads/seed/job-1.svg"],
    sellerEmail: "ali@adbaza.demo",
    daysAgo: 1,
  },
  {
    title: "Part-time Tutor (Math & Physics)",
    description:
      "Need home tutor for Matric student in Bahria. 3 days/week, evenings. Female tutor preferred.",
    pricePkr: 25000,
    category: "jobs",
    area: "Bahria Town",
    phone: "03219876543",
    whatsapp: "03219876543",
    images: ["/uploads/seed/job-2.svg"],
    sellerEmail: "sana@adbaza.demo",
    daysAgo: 2,
  },
  {
    title: "Delivery Rider — Restaurant Chain",
    description:
      "Bike + CNIC required. Fuel allowance + per delivery. Flexible hours. Apply via WhatsApp.",
    pricePkr: 40000,
    category: "jobs",
    area: "Commercial Market",
    phone: "03335551234",
    whatsapp: "03335551234",
    images: ["/uploads/seed/job-3.svg"],
    sellerEmail: "hassan@adbaza.demo",
    daysAgo: 0,
  },
  {
    title: "Accountant — Small Trading Firm",
    description:
      "Maintain books, invoices, bank reconciliation. Intermediate + computer skills. DHA office.",
    pricePkr: 55000,
    category: "jobs",
    area: "DHA",
    phone: "03112223344",
    images: ["/uploads/seed/job-4.svg"],
    sellerEmail: "ayesha@adbaza.demo",
    daysAgo: 4,
  },
  {
    title: "Receptionist — Dental Clinic",
    description:
      "Front desk, appointments, polite communication. Female preferred. Morning shift.",
    pricePkr: 30000,
    category: "jobs",
    area: "Askari",
    phone: "03001234567",
    whatsapp: "03001234567",
    images: ["/uploads/seed/job-5.svg"],
    sellerEmail: "ali@adbaza.demo",
    daysAgo: 5,
  },
  {
    title: "Graphic Designer (Freelance)",
    description:
      "Need local designer for social posts and flyers for a furniture store. Portfolio required.",
    pricePkr: 20000,
    category: "jobs",
    area: "Satellite Town",
    phone: "03219876543",
    images: ["/uploads/seed/job-6.svg"],
    sellerEmail: "sana@adbaza.demo",
    daysAgo: 3,
  },
];

async function main() {
  await prisma.report.deleteMany();
  await prisma.listing.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("password123", 10);
  const users = [];
  for (const s of sellers) {
    users.push(
      await prisma.user.create({
        data: {
          name: s.name,
          email: s.email,
          phone: s.phone,
          passwordHash,
        },
      }),
    );
  }

  const byEmail = Object.fromEntries(users.map((u) => [u.email, u]));

  for (const item of listings) {
    const seller = byEmail[item.sellerEmail];
    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - (item.daysAgo ?? 0));
    await prisma.listing.create({
      data: {
        title: item.title,
        description: item.description,
        pricePkr: item.pricePkr,
        category: item.category,
        city: "Rawalpindi",
        area: item.area,
        phone: item.phone,
        whatsapp: item.whatsapp ?? null,
        images: JSON.stringify(item.images),
        status: "active",
        userId: seller.id,
        createdAt,
      },
    });
  }

  console.log(`Seeded ${users.length} users and ${listings.length} listings`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
