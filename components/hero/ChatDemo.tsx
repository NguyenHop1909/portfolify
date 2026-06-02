export default function ChatDemo() {
  return (
    <div
      className="
      mt-20
      w-full
      max-w-4xl
      rounded-3xl
      border
      bg-white
      p-6
      shadow-xl
      "
    >
      <div
        className="
        h-64
        rounded-2xl
        bg-gray-100
        p-5
        text-gray-500
        "
      >
        Make me a bot that automatically replies to Slack messages
      </div>

      <div className="mt-4 flex flex-wrap gap-3">

        <button className="rounded-xl border px-4 py-2">
          Automate Process
        </button>

        <button className="rounded-xl border px-4 py-2">
          AI Agent
        </button>

        <button className="rounded-xl border px-4 py-2">
          Workflow
        </button>

        <button
          className="
          ml-auto
          rounded-xl
          bg-black
          px-5
          py-2
          text-white
          "
        >
          Send
        </button>

      </div>
    </div>
  );
}