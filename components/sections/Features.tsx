import { LayoutTemplate, Rocket, Sparkles } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: LayoutTemplate,
      title: "Templates",
      description:
        "Ready-to-use portfolio layouts built for developers, designers and agencies.",
    },
    {
      icon: Sparkles,
      title: "Animations",
      description:
        "Smooth interactions and modern motion effects powered by Framer Motion.",
    },
    {
      icon: Rocket,
      title: "Deploy",
      description:
        "Launch your portfolio instantly with a fast and simple deployment workflow.",
    },
  ];

  return (
    <section className="py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="
            rounded-full
            border
            bg-white
            px-4
            py-2
            text-sm
            font-medium
            text-red-500
            "
          >
            Features
          </span>

          <h2
            className="
            mt-6
            text-5xl
            font-bold
            tracking-tight
            md:text-6xl
            "
          >
            Everything you need
          </h2>

          <p
            className="
            mt-6
            text-lg
            text-gray-500
            "
          >
            Build beautiful portfolio websites with modern templates, animations
            and one-click deployment.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="
                group
                rounded-3xl
                border
                bg-white
                p-8
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-2
                hover:shadow-2xl
                "
              >
                {/* Icon */}
                <div
                  className="
                  mb-6
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-red-500
                  to-orange-400
                  text-white
                  "
                >
                  <Icon size={28} />
                </div>

                {/* Title */}
                <h3
                  className="
                  text-2xl
                  font-bold
                  "
                >
                  {feature.title}
                </h3>

                {/* Description */}
                <p
                  className="
                  mt-4
                  leading-relaxed
                  text-gray-500
                  "
                >
                  {feature.description}
                </p>

                {/* Learn More */}
                <button
                  className="
                  mt-6
                  font-medium
                  text-red-500
                  transition
                  group-hover:translate-x-1
                  "
                >
                  Learn More →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
