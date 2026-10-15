import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  console.log("🌴 بدء زرع بيانات DateMarket...");

  // --- مستخدمون تجريبيون (بيانات وهمية للتطوير فقط) ---
  const adminPasswordHash = await bcrypt.hash("Admin@12345", 12);
  const customerPasswordHash = await bcrypt.hash("Customer@12345", 12);

  const admin = await db.user.upsert({
    where: { email: "admin@datemarket.ma" },
    update: {},
    create: {
      name: "مدير DateMarket",
      email: "admin@datemarket.ma",
      passwordHash: adminPasswordHash,
      role: "ADMIN",
    },
  });
  console.log(`  ✓ مستخدم مسؤول: ${admin.email}`);

  const customer = await db.user.upsert({
    where: { email: "customer@datemarket.ma" },
    update: {},
    create: {
      name: "عميل تجريبي",
      email: "customer@datemarket.ma",
      passwordHash: customerPasswordHash,
      role: "CUSTOMER",
      phone: "+212600000000",
    },
  });

  // --- تصنيفات ---
  const categoriesData = [
    { name: "المجهول (Medjool)", slug: "majhoul", description: "تمور المجهول", originGroup: "MOROCCAN" as const },
    { name: "بوفقوس", slug: "boufeggous", description: "تمور بوفقوس المغربية", originGroup: "MOROCCAN" as const },
    { name: "بوسكري", slug: "bouskri", description: "تمور بوسكري المغربية", originGroup: "MOROCCAN" as const },
    { name: "الخلاص", slug: "khalas", description: "تمور الخلاص", originGroup: "INTERNATIONAL" as const },
    { name: "تمر العجوة", slug: "ajwa", description: "تمر العجوة", originGroup: "INTERNATIONAL" as const },
    { name: "السكري", slug: "sukkari", description: "تمور السكري", originGroup: "INTERNATIONAL" as const },
  ];

  const categories = await Promise.all(
    categoriesData.map((c) =>
      db.category.upsert({
        where: { slug: c.slug },
        update: { originGroup: c.originGroup },
        create: c,
      })
    )
  );
  const catByslug = Object.fromEntries(categories.map((c) => [c.slug, c]));

  // --- منتجات تجريبية ---
  const productsData = [
    {
      name: "تمر مجدول فاخر - درجة أولى",
      slug: "medjool-premium",
      description: "تمور مجدول مغربية كبيرة الحجم، طرية وحلوة، مثالية للتقديم أو كهدية فاخرة.",
      price: 89.9,
      stock: 45,
      weight: "500g",
      image: "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?q=80&w=800&auto=format&fit=crop",
      categoryId: catByslug["majhoul"].id,
      featured: true,
    },
    {
      name: "تمر مجدول - عبوة عائلية",
      slug: "medjool-family-pack",
      description: "عبوة كبيرة من تمور المجدول الفاخرة، مناسبة للعائلات والمناسبات.",
      price: 159.9,
      stock: 20,
      weight: "1kg",
      image: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?q=80&w=800&auto=format&fit=crop",
      categoryId: catByslug["majhoul"].id,
      featured: false,
    },
    {
      name: "تمر المجهول الطري",
      slug: "majhoul-soft",
      description: "تمور المجهول المغربية الطرية ذات المذاق الغني، معبأة بعناية.",
      price: 75.0,
      stock: 30,
      weight: "500g",
      image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?q=80&w=800&auto=format&fit=crop",
      categoryId: catByslug["majhoul"].id,
      featured: true,
    },
    {
      name: "تمر بوفقوس التقليدي",
      slug: "boufeggous-traditional",
      description: "تمور بوفقوس المغربية الأصيلة بطعمها التقليدي المميز.",
      price: 55.0,
      stock: 0,
      weight: "500g",
      image: "https://images.unsplash.com/photo-1591209627643-b40e26f4b4b6?q=80&w=800&auto=format&fit=crop",
      categoryId: catByslug["boufeggous"].id,
      featured: false,
    },
    {
      name: "تمر الخلاص المميز",
      slug: "khalas-special",
      description: "تمور الخلاص متوسطة الحلاوة بقوام متماسك ونكهة مميزة.",
      price: 65.0,
      stock: 8,
      weight: "500g",
      image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=800&auto=format&fit=crop",
      categoryId: catByslug["khalas"].id,
      featured: true,
    },
    {
      name: "تمر العجوة الفاخر",
      slug: "ajwa-premium",
      description: "تمر العجوة عالي الجودة، معروف بفوائده ومذاقه الفريد.",
      price: 120.0,
      stock: 15,
      weight: "500g",
      image: "https://images.unsplash.com/photo-1604423041882-92260238af79?q=80&w=800&auto=format&fit=crop",
      categoryId: catByslug["ajwa"].id,
      featured: true,
    },
  ];

  const products = await Promise.all(
    productsData.map((p) => db.product.upsert({ where: { slug: p.slug }, update: {}, create: p }))
  );

  // --- طلب تجريبي ---
  const existingOrder = await db.order.findFirst({ where: { userId: customer.id } });
  if (!existingOrder) {
    const item1 = products[0];
    const item2 = products[2];
    const subtotal = Number(item1.price) * 2 + Number(item2.price) * 1;
    const deliveryFee = subtotal >= 500 ? 0 : 30;

    await db.order.create({
      data: {
        userId: customer.id,
        status: "DELIVERED",
        subtotal,
        deliveryFee,
        total: subtotal + deliveryFee,
        customerName: customer.name,
        customerPhone: "+212600000000",
        customerEmail: customer.email,
        shippingAddress: "شارع محمد الخامس، رقم 12",
        shippingCity: "الدار البيضاء",
        shippingCountry: "Morocco",
        paymentMethod: "CASH_ON_DELIVERY",
        items: {
          create: [
            {
              productId: item1.id,
              productName: item1.name,
              price: item1.price,
              quantity: 2,
              subtotal: Number(item1.price) * 2,
            },
            {
              productId: item2.id,
              productName: item2.name,
              price: item2.price,
              quantity: 1,
              subtotal: Number(item2.price),
            },
          ],
        },
      },
    });
  }

  console.log("✅ تم زرع البيانات بنجاح.");
  console.log("—".repeat(40));
  console.log("بيانات دخول تجريبية (للتطوير فقط):");
  console.log(`  المسؤول:  admin@datemarket.ma / Admin@12345`);
  console.log(`  عميل:     customer@datemarket.ma / Customer@12345`);
  console.log("—".repeat(40));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
