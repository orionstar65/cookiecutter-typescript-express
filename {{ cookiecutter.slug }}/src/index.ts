import cors from "cors";
import express, { Express, Request, Response } from "express";
import expressListRoutes from "express-list-routes";
import createErrorHandler from "error-handler-json";
import morgan from "morgan";

import router from "./routes.js";
import settings from "./settings.js";

const app: Express = express();

function configureRoutes(app: Express) {
  app.use("/api", router);
}

/**
 * ## Middlewares
 *
 * Middlewares are any function you want to execute before, after, or wrapping
 * the request. This includes configuring headers, auth, logging, etc.
 *
 */
function configureMiddlewares(app: Express) {
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // TODO: Figure out how to hook the stdCfg here!
  app.use(morgan("tiny")); // logging

  if (["dev", "local"].includes(settings.ENV)) {
    app.use(createErrorHandler({}));
  }
}

/**
 * ## Health Checks
 *
 * What constitutes service health is a contentious topic. Should a service be
 * considered unhealthy if its service dependencies / integrations are unhealthy?
 *
 * As is always the case in software engineering, the answer is "sometimes".
 *
 * What is not up for debate is the usefulness of health checks like `liveness`
 * and `readiness`. A naive "ok" implementation is sufficient for most use cases
 * to symbolize that the service is at least reachable, and a clear place for
 * more complexity is requirement anyway.
 *
 */
function configureHealthChecks(app: Express) {
  app.get("/", (request: Request, response: Response) => {
    response.status(200).json({
      status: "ok",
      time: Date.now(),
      data: `Hello, from ${request.hostname}.`,
    });
  });

  app.get("/liveness", (request: Request, response: Response) => {
    /*
    1. is the container alive?

      A service is not alive if it's not even up and able to respond.

    */
    response.status(200).json({ status: "ok" });
  });

  app.get("/readiness", (request: Request, response: Response) => {
    /*
    1. is the container ready to respond to requests?

      A service is not ready if it's not even up and able to respond.

    2. is it healthy enough respond to requests?

      A service is not ready if its internal state isn't healthy and it would
      corrupt data or user experience.

    3. are dependent services alive and ready?

      A service is not ready to serve requests if its backend isn't accessible
      or it can't send events to a queue for downstream services.
    */
    response.status(200).json({ status: "ok" });
  });
}

function start(app: Express) {
  configureHealthChecks(app);
  configureMiddlewares(app);
  configureRoutes(app);
  expressListRoutes(app);

  app.listen(settings.PORT, () => {
    console.log(
      `[server]: Server is running at ${settings.HOST}:${settings.PORT}`,
    );
  });
}

start(app);
