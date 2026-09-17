import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // Unsplash مستعملة فبيانات seed التجريبية فقط.
      // فالإنتاج، بدّلها بدومين تخزين الصور الحقيقي ديالك (Cloudinary, S3, CDN خاص...).
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
