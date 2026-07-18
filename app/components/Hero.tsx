import SearchBar from "./SearchBar";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center py-24 text-center">
      <h2 className="text-5xl font-bold text-gray-800">
        Find Your Dream Job
      </h2>

      <p className="mt-4 text-lg text-gray-600">
        Search thousands of jobs from top companies.
      </p>

      <div className="mt-8">
        <SearchBar />
      </div>
    </section>
  );
}