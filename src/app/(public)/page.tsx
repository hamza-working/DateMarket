import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Package, Truck, Sparkles } from "lucide-react";
import { getFeaturedProducts, getCategories } from "@/lib/services/product-service";
import { ProductCard } from "@/components/store/product-card";
import { ORIGIN_GROUP_LABELS } from "@/lib/constants";

export default async function HomePage() {
  const [featured, categories] = await Promise.all([
    getFeaturedProducts(8),
    getCategories(),
  ]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="text-center lg:text-start">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5 text-sm font-medium text-amber-800">
              <Sparkles className="h-4 w-4" /> جودة مغربية أصيلة
            </span>
            <h1 className="text-4xl font-bold leading-tight text-stone-900 sm:text-5xl">
              اكتشف مذاق التمور المغربية الأصيلة
            </h1>
            <p className="mt-5 max-w-xl text-lg text-stone-600 lg:mx-0 mx-auto">
              تمور مغربية مختارة بعناية، بجودة عالية تصل إلى باب منزلك.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href="/shop"
                className="rounded-full bg-amber-700 px-8 py-3 text-center font-medium text-white shadow-sm hover:bg-amber-800"
              >
                تسوق الآن
              </Link>
              <Link
                href="/shop"
                className="rounded-full border border-stone-300 px-8 py-3 text-center font-medium text-stone-800 hover:bg-stone-50"
              >
                اكتشف منتجاتنا
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1609501676725-7186f017a4b7?q=80&w=1200&auto=format&fit=crop"
              alt="تمور مغربية فاخرة"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Featured products */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-stone-900">منتجات مميزة</h2>
            <Link href="/shop" className="text-sm font-medium text-amber-800 hover:underline">
              عرض الكل ←
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="bg-stone-50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-stone-900">تصنيفات التمور</h2>
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
                          {(["MOROCCAN", "INTERNATIONAL"] as const).map((group) => {
              const list = categories.filter((c) => c.originGroup === group);
              if (list.length === 0) return null;
              return (
                <div key={group} className="mb-10 last:mb-0">
                  <h3 className="mb-4 text-lg font-semibold text-stone-800">
                    {ORIGIN_GROUP_LABELS[group]}
                  </h3>
                  <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
                    {list.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/categories/${cat.slug}`}
                        className="group flex flex-col items-center gap-3 rounded-2xl border border-stone-200 bg-white p-5 text-center transition-shadow hover:shadow-md"
                      >
                        <div className="relative h-16 w-16 overflow-hidden rounded-full bg-amber-100">
                          {cat.image && <Image src={cat.image} alt={cat.name} fill className="object-cover" />}
                        </div>
                        <span className="text-sm font-medium text-stone-800 group-hover:text-amber-800">
                          {cat.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
            </div>
          </div>
        </section>
      )}

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center text-2xl font-bold text-stone-900">لماذا تختارنا</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, label: "جودة مختارة" },
            { icon: Sparkles, label: "منتجات مغربية" },
            { icon: Package, label: "تغليف بعناية" },
            { icon: Truck, label: "توصيل موثوق" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-3 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
                <Icon className="h-7 w-7" />
              </div>
              <p className="font-medium text-stone-800">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Promotional banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-l from-amber-800 to-amber-600 px-8 py-12 text-center text-white sm:flex-row sm:text-start">
          <div>
            <h3 className="text-2xl font-bold">توصيل مجاني عند الطلبات الكبيرة</h3>
            <p className="mt-2 text-amber-100">استفد من عروضنا الحصرية على أجود أصناف التمور</p>
          </div>
          <Link
            href="/shop"
            className="shrink-0 rounded-full bg-white px-8 py-3 font-medium text-amber-800 hover:bg-amber-50"
          >
            تسوق الآن
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center text-2xl font-bold text-stone-900">آراء عملائنا</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <p className="text-stone-600">
                منتجات ممتازة وتوصيل سريع. سأطلب مرة أخرى بالتأكيد.
              </p>
              <p className="mt-4 text-sm font-medium text-stone-900">عميل DateMarket</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-stone-900 py-16">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white">اشترك في نشرتنا البريدية</h2>
          <p className="mt-2 text-stone-300">كن أول من يعلم بالعروض والمنتجات الجديدة</p>
          <form className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              placeholder="بريدك الإلكتروني"
              className="h-12 flex-1 rounded-full border-0 px-5 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button
              type="submit"
              className="h-12 rounded-full bg-amber-700 px-8 font-medium text-white hover:bg-amber-800"
            >
              اشتراك
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
