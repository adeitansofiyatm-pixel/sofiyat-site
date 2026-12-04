/** @type {import('next').NextConfig} */
const nextConfig = {
  // Runs on Vercel as a normal Next.js app: pages are still pre-built, plus /api/contact sends emails with Resend.
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
