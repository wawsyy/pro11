import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  headers() {
    // FHEVM relayer SDK requires specific headers for thread support:
    // - Cross-Origin-Opener-Policy: same-origin
    // - Cross-Origin-Embedder-Policy: require-corp
    // These headers are required for SharedArrayBuffer support which is needed for FHE operations
    // Note: These headers may block some third-party resources, but are necessary for FHEVM
    return Promise.resolve([
      {
        source: '/',
        headers: [
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin', // Required for FHEVM relayer SDK threads
          },
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'require-corp', // Required for SharedArrayBuffer support
          },
        ],
      },
    ]);
  }
};

export default nextConfig;

