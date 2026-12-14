import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    // Change this to your deployed Render URL to test the live site
    baseUrl: "http://localhost:5173",
    video: true,
    supportFile: false,
  },
});
