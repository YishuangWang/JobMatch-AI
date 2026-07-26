import { defineManifest } from "@crxjs/vite-plugin";

export default defineManifest({
  manifest_version: 3,
  name: "JobMatch AI",
  version: "0.1.0",
  description: "AI-powered LinkedIn job matcher.",

  content_scripts: [
    {
      matches: ["https://www.linkedin.com/jobs/*"],
      js: ["src/content.ts"],
    },
  ],
});