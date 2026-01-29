import Link from "next/link";
import type { CSSProperties, MouseEvent } from "react";
import type { Job } from "@/lib/jobs";

export type JobCardProps = {
  job: Job;
  index: number;
  isActive?: boolean;
  liked?: boolean;
  onToggleLike?: (id: string) => void;
  onSelect?: (id: string) => void;
  onNavigate?: (id: string) => void;
  href?: string;
};

const getRingColor = (match: number) => {
  if (match >= 90) return "#b6f21c";
  if (match >= 80) return "#c4f25a";
  return "#f5c542";
};

export default function JobCard({
  job,
  index,
  isActive,
  liked,
  onToggleLike,
  onSelect,
  onNavigate,
  href
}: JobCardProps) {
  const handleCardClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("button")) return;
    onSelect?.(job.id);
    onNavigate?.(job.id);
  };

  return (
    <div
      className={`job-card ${isActive ? "active" : ""}`}
      style={{ "--delay": `${index * 0.08}s` } as CSSProperties}
      onClick={handleCardClick}
      data-navigable={Boolean(href)}
    >
      <div
        className="match-ring"
        style={{
          "--percent": job.match,
          "--ring": getRingColor(job.match)
        } as CSSProperties}
      >
        <span>
          {job.match}%
          <br />
          Match
        </span>
      </div>
      <div className="job-main">
        <div className="job-title">
          {href ? <Link href={href}>{job.title}</Link> : <span>{job.title}</span>}
        </div>
        <div className="job-sub">
          <span>🏢 {job.company}</span>
          <span>📍 {job.location}</span>
          <span>📡 {job.mode}</span>
        </div>
        <div className="job-tags">
          {job.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className="job-footer">
          <div className="job-meta">
            <span>{job.posted}</span>
            <span>{job.applicants}</span>
          </div>
          <div className="job-actions">
            <button className="btn btn-ghost" type="button">
              Apply
            </button>
            <button className="btn btn-lime" type="button">
              Mock Interview
            </button>
          </div>
        </div>
      </div>
      <div className="job-actions">
        <button className="icon-btn" type="button" aria-label="Share">
          ↗
        </button>
        <button
          className={`icon-btn heart ${liked ? "active" : ""}`}
          type="button"
          aria-label="Save"
          onClick={() => onToggleLike?.(job.id)}
        >
          ❤
        </button>
      </div>
    </div>
  );
}
