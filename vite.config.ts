import { tanstackRouter } from "@tanstack/router-plugin/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
      // Sem isso, o splitter com HMR emite `TSRSplitComponent`, que pode sumir no DCE e quebrar o SSR (ReferenceError).
      codeSplittingOptions: { addHmr: false },
    }),
    tanstackStart(),
    nitro(),
    react(),
    tailwindcss(),
  ],
});
