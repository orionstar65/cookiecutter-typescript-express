import { Request, Response, Router } from "express";

const router: Router = Router();

router.get("", hello);
async function hello(request: Request, response: Response) {
  response.status(200).json({
    status: "ok",
    time: Date.now(),
    data: `Hello, ${request.query?.to || "World"}!`,
  });
}

export default router;
