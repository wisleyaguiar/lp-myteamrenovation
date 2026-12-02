// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Fora do literal: o tipo da Lovable não lista routeRules, mas ela repassa tudo ao Nitro.
const nitro = {
  preset: process.env.NITRO_PRESET || "node-server",
  // LP Black Friday encerrada: tudo em /blackfriday vai para /holiday com path e UTMs.
  // 307 (padrão) mantém o POST de quem ainda tem a página antiga aberta.
  routeRules: { "/blackfriday/**": { redirect: "/holiday/**" } },
};

export default defineConfig({
  nitro,
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
