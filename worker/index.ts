import { Hono } from "hono";
import { jsxrpcMiddleware, registerRpcComponents } from "jsxrpc/server";
import { ServerComponent } from "../src/components/server-component";

export const serverRegistry = registerRpcComponents({ ServerComponent });

const app = new Hono();

app.use("*", async (c, next) => {
  const maybeRequest = await jsxrpcMiddleware(serverRegistry, c.req.raw);
  if (maybeRequest) {
    return maybeRequest;
  }

  return await next();
});

export default app;
