import {jobs} from "./data";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import JobCard from "./components/JobCard";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <div className="max-w-6xl mx-auto p-8">
        <h2 className="text-3xl font-bold mb-6">
          Featured Jobs
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {jobs.map((job) => (
  <JobCard
    key={job.id}
    title={job.title}
    company={job.company}
    location={job.location}
    salary={job.salary}
  />
))}
        </div>
      </div>
    </>
  );
}