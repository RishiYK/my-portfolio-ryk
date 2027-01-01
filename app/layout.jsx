import "@fontsource-variable/manrope";
import "./globals.css";
import { site, asset } from "../site.mjs";
import projects from "./projects.json";

const title = "Rishi YK | Web Developer & Motion Designer";
const description = "Explore Rishi YK's web apps, Python tools and motion graphics, including MINIME, TakeSpot and DevVault. Get in touch for freelance projects and collaborations.";
const image = new URL("pfp.jpg", site).href;

export const metadata = {
  metadataBase: site,
  title, description,
  authors: [{ name: "Rishi YK" }],
  alternates: { canonical: site.href },
  icons: { icon: asset("favicon.png") },
  openGraph: {
    type: "website", siteName: "Rishi YK", title, description, url: site.href,
    images: [{ url: image, alt: "Rishi YK", width: 2268, height: 4032 }]
  },
  twitter: { card: "summary", title, description, images: [image] },
  robots: { index: true, follow: true }
};

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site.href, name: title, description,
  mainEntity: {
    "@type": "Person", name: "Rishi YK", url: site.href, image,
    jobTitle: "Web Developer and Motion Designer",
    sameAs: ["https://www.instagram.com/rishi.yk/", "https://www.linkedin.com/in/rishi-yk/"]
  },
  hasPart: projects.map(({ name, description, url }) => ({
    "@type": "CreativeWork", name, description, url
  }))
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify(profile).replace(/</g, "\\u003c")
        }} />
        {children}
      </body>
    </html>
  );
}
