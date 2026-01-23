import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {},
  images:{
    remotePatterns:[{
      protocol: 'https',
      hostname: 'ik.imagekit.io',
    },{
      protocol: 'https',
      hostname: 'lh3.googleusercontent.com',
    }]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
        ],
      },
      {
        source: '/:path*.pdf',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/pdf',
          },
          {
            key: 'Content-Disposition',
            value: 'inline',
          },
        ],
      },
      {
        source: '/pdf.worker.min.js',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/javascript',
          },
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'credentialless',
          },
        ],
      },
    ];
  },
  webpack: (config, { webpack, isServer }) => {
    // Fix for pdfjs-dist - canvas is a Node.js module, not available in browser
    config.resolve.alias = {
      ...config.resolve.alias,
      canvas: false,
    };
    
    // CRITICAL: Force all pdfjs-dist imports to use root version 3.11.174
    // This ensures @react-pdf-viewer uses the correct version
    config.resolve.alias['pdfjs-dist'] = path.resolve(__dirname, 'node_modules/pdfjs-dist');
    
    // Add fallback for webpack 5 (both server and client)
    config.resolve.fallback = {
      ...config.resolve.fallback,
      canvas: false,
    };
    
    // Ignore canvas module during build
    config.plugins.push(
      new webpack.IgnorePlugin({
        resourceRegExp: /^canvas$/,
      })
    );
    
    return config;
  },
};

export default nextConfig;
