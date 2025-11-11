/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
        port: '',
      },
      {
        protocol: 'https',
        hostname: 's3-alpha-sig.figma.com',
        pathname: '/**',
        port: '',
      },
    ],
  },
};

export default nextConfig;

//https://images.unsplash.com/photo-1423592707957-3b212afa6733?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D

// https://s3-alpha-sig.figma.com/img/e14a/3f27/7c8e5f161fd1317ecc5ff8ae5fafbfe2?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=WcNd5witcmRPCsvMQvhXz26NPZXpo6VYuEJ8KR7W1NDJItMde1xERD1FIdksYwFw90r2bQ5DXi6awaUZYanudnBLLHGohtyYuijykBbJ7RtdfmEuQQtqIMpNcOQOKYuxzl5GtQb4lpNCwFh0FlxfJiZTvaIcJkt9d5CS3FhphupEyAA~hlC8fszfrpx288KPlWUWt5xuWIXY84yC9fGFTuGc2-qVqgG0xFzvs2Sxsdtpvn9jZkjme1hYDicb3ALSPNU5JYjpSB7ijVbL6yKmSFEBiU4Mp~xUFje-XsKz-bvnahvjDoxIhd9l5afCnctnw03KxyjbKp4hAE6lIdvO3w__
