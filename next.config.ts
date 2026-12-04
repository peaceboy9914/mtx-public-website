import type { NextConfig } from "next";

const securityHeaders = [
  // Only this site may frame its pages (clickjacking protection).
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  // Two years of HTTPS-only. Subdomains are left out until each one is confirmed to serve HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Founder's digital business card contact file (linked from the printed card's QR code).
      {
        source: "/mahdi.vcf",
        headers: [
          { key: "Content-Type", value: "text/vcard; charset=utf-8" },
          { key: "Content-Disposition", value: 'inline; filename="Mahdi_Nurazaman.vcf"' },
        ],
      },
    ];
  },
  async rewrites() {
    // The QR code on the printed business card points to /mahdi.
    return [{ source: "/mahdi", destination: "/card/mahdi.html" }];
  },
};

export default nextConfig;
