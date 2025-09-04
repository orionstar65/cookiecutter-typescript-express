import { Express } from "express";
import expressListRoutes from "express-list-routes";

import Server from "@pryon/express/index.js";

import router from "@pryon/{{ cookiecutter.slug }}/routes.js";
import pkg from "../package.json" with { type: "json" };

export const { app, start, shutdown } = new Server();

// Initialize any router-level middlewares, like authentication.
// export this for testing
export function init(app: Express) {
  app.use("/api", router);
}

init(app);
export default app;

// if __name__ == "__main__":
if (import.meta.url.endsWith(pkg.module)) {
  start();
  expressListRoutes(app);
}
