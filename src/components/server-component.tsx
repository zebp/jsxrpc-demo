import { client, useClientComponents, useState } from "jsxrpc/server";
import type { clientRegistry } from "../main";

export function ServerComponent() {
  const { Counter } = useClientComponents<typeof clientRegistry>();
  const [count, setCount] = useState(0);

  return (
    <div className="border border-dashed border-red-500 flex flex-col gap-3 p-2">
      <h2 className="font-mono ">server component</h2>
      Count: {count}
      
      {/* By wrapping a function in `client` you run it on the client */}
      <button
        onClick={client(() => alert("hello, world!"))}
        className="bg-red-500 button"
      >
        Click handler runs on client
      </button>
      
      {/* Server components can manage state and let client-componets dispatch updates*/}
      <Counter count={count} setCount={setCount} />
    </div>
  );
}
