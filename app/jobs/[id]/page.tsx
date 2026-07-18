export default function JobDetails() {
  return (
    <div className="max-w-4xl mx-auto p-10">
      <h1 className="text-4xl font-bold">Frontend Developer</h1>

      <p className="text-gray-600 mt-3">
        Google • Pune
      </p>

      <p className="text-green-600 text-xl font-bold mt-4">
        ₹8 - ₹12 LPA
      </p>

      <h2 className="text-2xl font-semibold mt-8">
        Job Description
      </h2>

      <p className="mt-3">
        We are looking for a Frontend Developer with knowledge of React,
        Next.js and Tailwind CSS.
      </p>

      <button className="mt-8 bg-blue-700 text-white px-6 py-3 rounded-lg">
        Apply Now
      </button>
    </div>
  );
}