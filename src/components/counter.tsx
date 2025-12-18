import type { Rpc } from "jsxrpc/client";

type ClientComponentProps = Rpc<{
  count: number;
  setCount: (count: number) => void;
}>;

export function Counter({ count, setCount }: ClientComponentProps) {
  return (
    <div className="border border-dashed border-blue-500 flex flex-col gap-2 p-2">
      <h2 className="font-mono text-blue-500">Counter (client component)</h2>
      Count passed via props {count}
      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-500 button"
      >
        Increment
      </button>
    </div>
  );
}
