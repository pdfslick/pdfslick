const withMarkdoc = require('@markdoc/next.js')

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  agentRules: false,
  output: 'export',
  images: {
    unoptimized: true,
  },
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md'],
  turbopack: {},
  experimental: {
    agentUpgrade: false,
    scrollRestoration: true
  },
}

module.exports = withMarkdoc()(nextConfig)
