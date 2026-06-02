import { portfolioData } from "@/data/portfolio";

export default function DeveloperTemplate() {
  return (
    <div className="min-h-screen bg-black p-20 text-white">
      <h1 className="text-6xl font-bold">{portfolioData.name}</h1>

      <p className="mt-4 text-2xl">{portfolioData.role}</p>

      <p className="mt-8 max-w-xl text-gray-400">{portfolioData.bio}</p>
    </div>
  );
}
