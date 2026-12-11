/** @type {import('next').NextConfig} */
const nextConfig = {
  // Runs on Vercel as a normal Next.js app: pages are still pre-built, plus /api/contact sends emails with Resend.
  images: { unoptimized: true },
  trailingSlash: true,
  async redirects() {
    return ['intelicore-lead-routing', 'intelicore-courses', 'intelicore-task-tracker', 'ai-leadgen'].map((id) => ({
      source: `/case-studies/${id}/`, destination: '/case-studies/grant/', permanent: true,
    }));
  },
};
export default nextConfig;
