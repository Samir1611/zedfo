import withSerwistInit from "@serwist/next";

const withSerwist = withSerwistInit({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV !== "production",
});

const baseConfig = {
  reactStrictMode: true,
};
const finalConfig = process.env.NODE_ENV === "production" //Serwist is disabled in production due to turbopack
  ? withSerwist(baseConfig)
  : baseConfig;

export default finalConfig;