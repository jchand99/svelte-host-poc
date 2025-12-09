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
          eager: true,
          singleton: true,
        },
        "svelte/internal/client": {
          singleton: true,
        },
        "@svelte-router/core": {
          eager: true,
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
