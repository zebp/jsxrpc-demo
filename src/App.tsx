import { Suspense } from "react";
import { useRpcConnection } from "jsxrpc/client";

import type { serverRegistry } from "../worker/index";
import { clientRegistry } from "./main";

export default function App() {
  const { ServerComponent } = useRpcConnection<typeof serverRegistry>({
    clientRegistry,
  });

  return (
    <main className="flex flex-col p-2 items-center justify-center h-screen">
      <div className="flex flex-col gap-6">
        <header>
          <h1 className="font-medium text-3xl">capnweb + react</h1>
          <h2 className="text-large italic">
            a component-over-rpc library built over{" "}
            <a
              className="text-blue-500"
              href="https://github.com/cloudflare/capnweb"
            >
              capnweb
            </a>
          </h2>
        </header>
        <Suspense fallback={<p>loading...</p>}>
          <ServerComponent />
        </Suspense>
      </div>
    </main>
  );
}
