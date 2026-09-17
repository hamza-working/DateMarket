import { db } from "@/lib/db";

export default async function AdminCustomersPage() {
  const customers = await db.user.findMany({
    where: { role: "CUSTOMER" },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { orders: true } } },
  });

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-stone-900">العملاء</h1>
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-stone-200 bg-stone-50 text-stone-500">
            <tr>
              <th className="p-4 text-start">الاسم</th>
              <th className="p-4 text-start">البريد الإلكتروني</th>
              <th className="p-4 text-start">عدد الطلبات</th>
              <th className="p-4 text-start">تاريخ التسجيل</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {customers.map((c) => (
              <tr key={c.id}>
                <td className="p-4 font-medium text-stone-900">{c.name}</td>
                <td className="p-4 text-stone-600">{c.email}</td>
                <td className="p-4 text-stone-600">{c._count.orders}</td>
                <td className="p-4 text-stone-500">
                  {new Intl.DateTimeFormat("ar-MA", { dateStyle: "medium" }).format(c.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {customers.length === 0 && (
          <p className="p-10 text-center text-stone-500">لا يوجد عملاء مسجلون بعد.</p>
        )}
      </div>
    </div>
  );
}
