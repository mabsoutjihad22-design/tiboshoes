import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import fs from "fs";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    {
      name: "admin-static-entry",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const urlPath = (req.url || "").split("?")[0];
          if (
            urlPath !== "/admin" &&
            urlPath !== "/admin/" &&
            urlPath !== "/admin/index.php"
          ) {
            return next();
          }

          const filePath = path.resolve(__dirname, "public/admin/index.php");
          try {
            const html = fs.readFileSync(filePath, "utf-8");
            res.statusCode = 200;
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(html);
          } catch {
            next();
          }
        });
      },
    },
    react(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
