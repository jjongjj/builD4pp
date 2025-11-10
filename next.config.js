/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // 서버리스 배포 최적화
  output: 'standalone',
  // 환경 변수 설정
  env: {
    CUSTOM_ENV: process.env.CUSTOM_ENV,
  },
  // 이미지 최적화
  images: {
    domains: [],
    formats: ['image/avif', 'image/webp'],
  },
  // 번들 분석 (필요시)
  // webpack: (config, { isServer }) => {
  //   if (!isServer) {
  //     config.optimization.splitChunks.cacheGroups = {
  //       ...config.optimization.splitChunks.cacheGroups,
  //       commons: {
  //         name: 'commons',
  //         chunks: 'all',
  //         minChunks: 2,
  //       },
  //     };
  //   }
  //   return config;
  // },
};

module.exports = nextConfig;
