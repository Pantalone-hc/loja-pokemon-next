/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingExcludes: { "*": ["./cms/**/*"] },
  serverExternalPackages: ["firebase-admin"],
}

export default nextConfig
