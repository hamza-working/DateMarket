import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <h3 className="mb-3 text-lg font-semibold text-amber-800">🌴 DateMarket</h3>
          <p className="text-sm leading-relaxed text-stone-600">
            متجر متخصص في بيع أجود أنواع التمور المغربية الأصيلة، بجودة عالية وتوصيل موثوق.
          </p>
          <div className="mt-4 flex gap-3">
            <a href="#" aria-label="Facebook" className="text-stone-400 hover:text-amber-800">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Instagram" className="text-stone-400 hover:text-amber-800">
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-stone-900">روابط سريعة</h4>
          <ul className="space-y-2 text-sm text-stone-600">
            <li><Link href="/" className="hover:text-amber-800">الرئيسية</Link></li>
            <li><Link href="/shop" className="hover:text-amber-800">المتجر</Link></li>
            <li><Link href="/account/orders" className="hover:text-amber-800">تتبع الطلب</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-stone-900">تواصل معنا</h4>
          <ul className="space-y-2 text-sm text-stone-600">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> الدار البيضاء، المغرب</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +212 6XX XXX XXX</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> contact@datemarket.ma</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-stone-900">معلومات</h4>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>الدفع عند الاستلام</li>
            <li>توصيل لجميع المدن</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-stone-200 py-5 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} DateMarket. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
