import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/resume/resume.pdf",
        destination: "/resume/Resume_1_Alfayad.pdf",
        permanent: true,
      },
      { source: "/who-is", destination: "/about", permanent: true },
      { source: "/whois", destination: "/about", permanent: true },
      { source: "/fayad", destination: "/who-is-fayad", permanent: true },
      { source: "/alfayad", destination: "/who-is-alfayad", permanent: true },
      { source: "/alfayad-s", destination: "/who-is-alfayad-s", permanent: true },
      { source: "/alfayad-shameer", destination: "/who-is-alfayad-shameer", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
};

export default function config(phase) {
  // Keep a production build from clearing an active dev server's manifests.
  return phase === PHASE_DEVELOPMENT_SERVER
    ? { ...nextConfig, distDir: ".next-dev" }
    : nextConfig;
}
