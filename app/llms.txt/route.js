import { site } from "../../site.mjs";
import projects from "../projects.json";

export const dynamic = "force-static";

export function GET() {
  const links = projects.map(({ name, url, description }) =>
    `- [${name}](${url}): ${description}`
  );

  const content = `# Rishi YK

> Rishi YK is a web developer and motion designer who builds web apps and developer tools and creates product animations and explainer videos.

## Portfolio

- [About Rishi](${site}#about): Design approach, photography and video highlights.
- [Experience](${site}#experience): Freelance motion design, video editing at DSC and an internship at Brewing Gadgets Dubai.
- [Project showcase](${site}#projects): Demos, screenshots and tools used for each project.

## Projects

${links.join("\n")}

## Contact

- [Contact Rishi](${site}#contact): Email rishiyk@gmail.com for development, motion graphics and freelance collaborations.
- [LinkedIn](https://www.linkedin.com/in/rishi-yk/)
- [Instagram](https://www.instagram.com/rishi.yk/)
`;

  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
