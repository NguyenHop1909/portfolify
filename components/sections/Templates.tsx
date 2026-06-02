export default function Templates() {
  const templates = [
    {
      title: "Minimal Portfolio",
      description: "Clean and modern portfolio layout.",
    },
    {
      title: "Agency Portfolio",
      description: "Perfect for creative agencies.",
    },
    {
      title: "Developer Portfolio",
      description: "Showcase projects and skills.",
    },
  ];

  return (
    <section id="templates" className="bg-white py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="text-center">
          <span
            className="
            rounded-full
            border
            px-4
            py-2
            text-sm
            font-medium
            text-red-500
            "
          >
            Templates
          </span>

          <h2
            className="
            mt-6
            text-5xl
            font-bold
            "
          >
            Ready To Launch
          </h2>

          <p
            className="
            mt-4
            text-gray-500
            "
          >
            Start with professionally designed templates.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {templates.map((template) => (
            <div
              key={template.title}
              className="
              overflow-hidden
              rounded-3xl
              border
              bg-white
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-2xl
              "
            >
              {/* Fake Screenshot */}
              <div
                className="
                h-72
                bg-gradient-to-br
                from-gray-100
                to-gray-200
                "
              />

              <div className="p-6">
                <h3
                  className="
                  text-2xl
                  font-bold
                  "
                >
                  {template.title}
                </h3>

                <p
                  className="
                  mt-3
                  text-gray-500
                  "
                >
                  {template.description}
                </p>

                <button
                  className="
                  mt-6
                  font-medium
                  text-red-500
                  "
                >
                  View Template →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
