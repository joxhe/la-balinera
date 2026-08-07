import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  // Permite probar el sitio desde el celular en la misma red local durante desarrollo
  // (Next.js 16 bloquea por defecto el HMR desde orígenes distintos a localhost).
  allowedDevOrigins: ["192.168.40.49"],
};

export default nextConfig;
