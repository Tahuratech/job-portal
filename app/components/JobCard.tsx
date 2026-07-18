import Link from "next/link";
type JobCardProps = {
  title: string;
  company: string;
  location: string;
  salary: string;
};

export default function JobCard({
  title,
  company,
  location,
  salary,
}: JobCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300 border">

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">{title}</h2>

        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
          Full Time
        </span>
      </div>

      <p className="text-gray-600 mt-3">
        🏢 {company}
      </p>

      <p className="text-gray-500">
        📍 {location}
      </p>

      <p className="text-blue-700 font-bold mt-4">
        💰 {salary}
      </p>

       <Link
       href="/jobs/1"
   className="mt-5 bg-blue-700 text-white px-5 py-2 rounded-lg w-full">
    Apply Now
</Link>

    </div>
  );
}