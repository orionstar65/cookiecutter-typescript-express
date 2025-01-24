import createErrorHandler from "error-handler-json";
import { Express } from "express";
import expressListRoutes from "express-list-routes";

import Server from "@pryon/express/index.js";

import router from "@pryon/{{ cookiecutter.slug }}/routes.js";
import pkg from "../package.json" with { type: "json" };

const { app, start } = new Server();

function init(app: Express) {
  app.use("/api", router);
  app.use(createErrorHandler({}));
}

init(app);
export default app;

if (import.meta.url.endsWith(pkg.module)) {
  start();
  expressListRoutes(app);
}
