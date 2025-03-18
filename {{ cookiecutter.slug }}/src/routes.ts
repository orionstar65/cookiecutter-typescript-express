import { Request, Response, Router } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

// import validate from "@pryon/express/validate.js"
// import { HelloRequest } from `@pryon/schemas/ext/hello.js'

const router: Router = Router();

// ## Mounting routes
// Using `router.get(...)` above the function looks like Python
// `@router.get(...)` decorator notation.
//
// REPLACE:
// To add validation middleware using `@pryon/schemas/ext/connectors' or other
// schema library.
//
// router.get("", validate({ query: /* implements pg.MessageDesc */ }, hello);
router.get("", hello);
async function hello(request: Request, response: Response) {
  response.status(StatusCodes.OK).json({
    status: ReasonPhrases.OK,
    time: Date.now(),
    data: `Hello, ${request.query?.to || "World"}!`,
  });
}

export default router;
