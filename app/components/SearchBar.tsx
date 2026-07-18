export default function SearchBar() {
  return (
    <div className="flex gap-4">
      <input
        type="text"
        placeholder="Search jobs..."
        className="w-80 rounded-lg border border-gray-300 px-4 py-3"
      />

      <button className="rounded-lg bg-blue-700 px-6 py-3 text-white hover:bg-blue-800">
        Search
      </button>
    </div>
  );
}