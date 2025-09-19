const createNextIntlPlugin = require('next-intl/plugin');
 
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = withNextIntl({
  images: {
    domains: ['images.unsplash.com', 'muliasmarak.org'],
  },
})

module.exports = nextConfig