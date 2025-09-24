// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: 'https', 
//         hostname: '**',
//       }
//     ],
//   },
//   };
  
//   export default nextConfig;

  
  /** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: process.env.NEXT_PUBLIC_API_URL.split('/')[2].split(':')[0],
        // port : process.env.NEXT_PUBLIC_API_URL.split(':')[1]
      },
    ],
  },
};

export default nextConfig;

  