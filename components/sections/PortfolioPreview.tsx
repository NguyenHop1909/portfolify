export default function PortfolioPreview() {
  const skills = [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
  ];

  return (
    <section className="bg-gray-50 py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="text-center">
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
            Portfolio Preview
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
            See What You Can Build
          </h2>

          <p
            className="
            mt-4
            text-lg
            text-gray-500
            "
          >
            Create stunning portfolios in minutes.
          </p>
        </div>

        {/* Preview Card */}
        <div className="mt-20 flex justify-center">
          <div
            className="
            w-full
            max-w-4xl
            overflow-hidden
            rounded-3xl
            border
            bg-white
            shadow-xl
            "
          >
            {/* Cover */}
            <div
              className="
              h-52
              bg-gradient-to-r
              from-red-500
              via-orange-500
              to-yellow-400
              "
            />

            {/* Content */}
            <div className="p-10">
              <div className="flex flex-col gap-8 md:flex-row md:items-center">
                {/* Avatar */}
                <div
                  className="
                  flex
                  h-28
                  w-28
                  items-center
                  justify-center
                  rounded-full
                  bg-gradient-to-br
                  from-red-500
                  to-orange-400
                  text-3xl
                  font-bold
                  text-white
                  "
                >
                  NA
                </div>

                {/* Info */}
                <div>
                  <h3 className="text-4xl font-bold">Nguyen Van A</h3>

                  <p className="mt-2 text-xl text-gray-500">
                    Frontend Developer
                  </p>

                  <p className="mt-4 max-w-2xl text-gray-600">
                    Passionate about building modern web experiences using
                    React, Next.js and TypeScript.
                  </p>
                </div>
              </div>

              {/* Skills */}
              <div className="mt-10 flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="
                    rounded-full
                    bg-gray-100
                    px-4
                    py-2
                    text-sm
                    font-medium
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-10 flex gap-4">
                <button
                  className="
                  rounded-xl
                  bg-gradient-to-r
                  from-red-500
                  to-orange-400
                  px-6
                  py-3
                  text-white
                  shadow-lg
                  "
                >
                  View Portfolio
                </button>

                <button
                  className="
                  rounded-xl
                  border
                  px-6
                  py-3
                  "
                >
                  Download CV
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
