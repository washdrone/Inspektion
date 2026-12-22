/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  poweredByHeader: false,
  env: { SITE_ENV: process.env.VERCEL_ENV || '' },
  async redirects() {
    return [
      { source: '/takinspektion-med-dronare', destination: '/tjanster/takinspektion', permanent: true },
      { source: '/fasadinspektion', destination: '/tjanster/fasadinspektion', permanent: true },
      { source: '/solcellsinspektion', destination: '/tjanster/solcellsinspektion', permanent: true },
      { source: '/termisk-inspektion', destination: '/tjanster/termisk-inspektion', permanent: true },
      { source: '/kunskapsbank/vad-ar-en-digital-tvilling', destination: '/tjanster/digital-tvilling', permanent: true },
      { source: '/vad-kostar-dronarinspektion', destination: '/priser', permanent: true },
      {
        source: '/inspektioner-med-dronare',
        destination: '/',
        permanent: true,
      },
      {
        source: '/inspektioner-med-dronare/takinspektion',
        destination: '/tjanster/takinspektion',
        permanent: true,
      },
      {
        source: '/inspektioner-med-dronare/fasadinspektion',
        destination: '/tjanster/fasadinspektion',
        permanent: true,
      },
      {
        source: '/inspektioner-med-dronare/solcellsinspektion',
        destination: '/tjanster/solcellsinspektion',
        permanent: true,
      },
      {
        source: '/inspektioner-med-dronare/byggplatsdokumentation',
        destination: '/branscher/bygg',
        permanent: true,
      },
      {
        source: '/inspektioner-med-dronare/industriell-inspektion',
        destination: '/tjanster/industriinspektion',
        permanent: true,
      },
      {
        source: '/inspektioner-med-dronare/priser',
        destination: '/priser',
        permanent: true,
      },
      {
        source: '/inspektioner-med-dronare/faq',
        destination: '/',
        permanent: true,
      },
      {
        source: '/inspektioner-med-dronare/case/takinspektion-flerbostadshus',
        destination: '/tjanster/takinspektion',
        permanent: true,
      },
      {
        source: '/inspektioner-med-dronare/case/byggplatsdokumentation-nyproduktion',
        destination: '/branscher/bygg',
        permanent: true,
      },
      {
        source: '/inspektioner-med-dronare/case/solcellsinspektion-kommersiell',
        destination: '/tjanster/solcellsinspektion',
        permanent: true,
      },
      {
        source: '/inspektioner-med-dronare/kontakt',
        destination: '/kontakt',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
