import { defineConfig } from "vitepress";

export default defineConfig({
  title: "EyeDraw",
  description: "Documentation for the EyeDraw medical drawing library",
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: "Guide", link: "/guide/introduction" },
      { text: "API", link: "/api/" },
      { text: "Domains", link: "/domains/" },
    ],
    sidebar: {
      "/guide/": [
        {
          text: "Guide",
          items: [
            { text: "Introduction", link: "/guide/introduction" },
            { text: "Architecture", link: "/guide/architecture" },
            { text: "Integration", link: "/guide/integration" },
            { text: "Documentation Map", link: "/guide/documentation-map" },
          ],
        },
      ],
      "/api/": [
        {
          text: "API",
          items: [
            { text: "Overview", link: "/api/" },
            { text: "Root Namespace", link: "/api/root" },
            { text: "ED Namespace", link: "/api/ed" },
            { text: "Drawing Primitives", link: "/api/drawing" },
            { text: "Views", link: "/api/views" },
            { text: "Toolbars", link: "/api/toolbars" },
            { text: "Tooling", link: "/api/tools" },
          ],
        },
      ],
      "/domains/": [
        {
          text: "Clinical Domains",
          items: [
            { text: "Overview", link: "/domains/" },
            { text: "Ophthalmology", link: "/domains/oph" },
            { text: "Strabismus", link: "/domains/strabismus" },
            { text: "Cardiology", link: "/domains/cd" },
            { text: "ENT", link: "/domains/ent" },
            { text: "Anaesthesia", link: "/domains/an" },
          ],
        },
      ],
    },
    socialLinks: [
      { icon: "github", link: "https://github.com/appertafoundation/EyeDraw" },
    ],
    search: {
      provider: "local",
    },
  },
});
