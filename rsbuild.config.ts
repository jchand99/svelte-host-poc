import { defineConfig } from "@rsbuild/core";
import { pluginSvelte } from "@rsbuild/plugin-svelte";
import { pluginModuleFederation } from "@module-federation/rsbuild-plugin";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [
    pluginSvelte(),
    pluginModuleFederation({
      name: "host",
      remotes: {
        // remote: "remote@http://localhost:3001/mf-manifest.json",
      },
      shared: {
        svelte: {
          singleton: true,
        },
        "svelte/internal/client": {
          singleton: true,
        },
      },
    }),
  ],
  server: {
    port: 3000,
  },
  html: {
    title: "Svelte Host",
  },
});
