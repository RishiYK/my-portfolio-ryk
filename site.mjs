export const onVercel = process.env.VERCEL === "1";
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const defaultUrl = onVercel
  ? (host ? `https://${host}/` : "http://localhost:3000/")
  : "https://rishiyk.github.io/my-portfolio-ryk/";
export const site = new URL(process.env.SITE_URL || defaultUrl);
site.pathname = site.pathname.replace(/\/?$/, "/");
export const basePath = !onVercel && process.env.NODE_ENV === "production" ? site.pathname.slice(0,-1) : "";
export const asset = file => basePath + "/" + file;
