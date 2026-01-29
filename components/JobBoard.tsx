"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import JobCard from "@/components/JobCard";
import { jobs } from "@/lib/jobs";

const tabs = [
  { id: "matched", label: "Matched", count: 3 },
  { id: "liked", label: "Liked", count: 1 },
  { id: "applied", label: "Applied", count: 1 }
];

export default function JobBoard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("matched");
  const [likedJobs, setLikedJobs] = useState<string[]>(["network-engineer"]);
  const [activeJob, setActiveJob] = useState(jobs[0]?.id ?? "");
  const [referencePulse, setReferencePulse] = useState(false);

  const filteredJobs = useMemo(() => {
    if (activeTab === "liked") {
      return jobs.filter((job) => likedJobs.includes(job.id));
    }
    return jobs;
  }, [activeTab, likedJobs]);

  return (
    <section className="board">
      <div className="board-header">
        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
              <span className="tab-badge">{tab.count}</span>
            </button>
          ))}
        </div>
        <div className="board-actions">
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => {
              setReferencePulse((prev) => !prev);
            }}
          >
            ↺ Change Job Reference
          </button>
          <button className="btn btn-ghost" type="button">
            Top matched
          </button>
        </div>
      </div>
      <div className="jobs">
        {filteredJobs.map((job, index) => {
          const isNavigable = job.id === "ux-designer";
          const href = isNavigable ? `/job/${job.id}` : undefined;

          return (
            <JobCard
              key={job.id}
              job={job}
              index={index}
              liked={likedJobs.includes(job.id)}
              isActive={referencePulse && activeJob === job.id}
              onSelect={(id) => setActiveJob(id)}
              href={href}
              onNavigate={(id) => {
                if (id === "ux-designer") {
                  router.push(`/job/${id}`);
                }
              }}
              onToggleLike={(id) =>
                setLikedJobs((prev) =>
                  prev.includes(id)
                    ? prev.filter((item) => item !== id)
                    : [...prev, id]
                )
              }
            />
          );
        })}
      </div>
    </section>
  );
}
