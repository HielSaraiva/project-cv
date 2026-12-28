import { execFile } from "node:child_process";
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  vite: {
    plugins: [
      {
        name: "portfolio-public-repositories",
        configureServer(server) {
          const refresh = () =>
            execFile(
              process.execPath,
              ["scripts/github.mjs", "--stale"],
              { timeout: 30000 },
              (error) => {
                if (error)
                  server.config.logger.warn("GitHub: using cached data");
              },
            );
          refresh();
          const timer = setInterval(refresh, 86400000);
          timer.unref();
          server.httpServer?.once("close", () => clearInterval(timer));
        },
      },
    ],
  },
  trailingSlash: "always",
  redirects: { "/": "/pt/" },
  devToolbar: { enabled: false },
});
