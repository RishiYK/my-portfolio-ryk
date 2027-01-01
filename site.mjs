export const site = new URL(process.env.SITE_URL || "https://rishiyk.github.io/my-portfolio-ryk/");
site.pathname = site.pathname.replace(/\/?$/, "/");
export const basePath = process.env.NODE_ENV === "production" ? site.pathname.slice(0,-1) : "";
export const asset = file => basePath + "/" + file;
