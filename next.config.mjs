/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: works on Vercel and any static host. The contact form posts straight to the Make webhook.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
