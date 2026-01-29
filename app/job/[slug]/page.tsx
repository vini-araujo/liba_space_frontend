import Link from "next/link";
import type { CSSProperties } from "react";
import RecommendationPanel from "@/components/RecommendationPanel";
import Sidebar from "@/components/Sidebar";
import { getJobDetail } from "@/lib/jobs";

export default function JobDetailPage({
  params
}: {
  params: { slug: string };
}) {
  const detail = getJobDetail(params.slug);

  if (!detail) {
    return (
      <main className="app-shell">
        <Link href="/" className="btn btn-ghost">
          ← Back to jobs
        </Link>
        <p>Job not found.</p>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <div className="board-header" style={{ marginBottom: 18 }}>
        <div className="tabs">
          <Link href="/" className="tab active">
            Matched <span className="tab-badge">3</span>
          </Link>
          <Link href="/" className="tab">
            Liked <span className="tab-badge">1</span>
          </Link>
          <Link href="/" className="tab">
            Applied <span className="tab-badge">1</span>
          </Link>
        </div>
        <div className="board-actions">
          <button className="btn btn-ghost" type="button">
            ← Back
          </button>
          <span className="detail-pill">27 applicants</span>
          <button className="icon-btn" type="button" aria-label="Share">
            ↗
          </button>
          <button className="icon-btn" type="button" aria-label="Save">
            ♡
          </button>
          <button className="btn btn-dark" type="button">
            Apply Now
          </button>
        </div>
      </div>
      <section className="layout">
        <Sidebar variant="compact" />
        <div style={{ display: "grid", gap: 18 }}>
          <section className="detail-hero">
            <div className="detail-card">
              <div className="detail-header">
                <div className="detail-logo" aria-hidden="true" />
                <div className="detail-head">
                  <span className="detail-pill">{detail.posted}</span>
                  <h1 className="hero-title" style={{ marginBottom: 0 }}>
                    {detail.title}
                  </h1>
                  <div className="job-sub">
                    <span>🏢 {detail.company}</span>
                    <span>📍 {detail.location}</span>
                    <span>📡 {detail.mode}</span>
                  </div>
                </div>
                <div className="detail-match">
                  <div
                    className="match-ring match-ring--compact"
                    style={
                      {
                        "--percent": detail.match,
                        "--ring": "#b6f21c"
                      } as CSSProperties
                    }
                  >
                    <span>{detail.match}% Match</span>
                  </div>
                </div>
              </div>
              <div className="detail-tags">
                {detail.badges.map((badge) => (
                  <span className="detail-pill" key={badge}>
                    {badge}
                  </span>
                ))}
                <span className="detail-pill">{detail.salary}</span>
              </div>
              <p className="detail-summary">{detail.summary}</p>
            </div>

            <div className="recommend-card recommend-card--wide">
              <div>
                <strong>Maximize your interview success</strong>
                <p className="detail-summary">
                  Our platform simulates real interview scenarios, helping you refine your responses and boost
                  your confidence.
                </p>
              </div>
              <div className="recommend-grid">
                <div>
                  <div className="recommend-title">Job-specific Simulations:</div>
                  <div>Practice with questions tailored to your target role.</div>
                </div>
                <div>
                  <div className="recommend-title">Actionable Feedback:</div>
                  <div>Get detailed analysis of your responses.</div>
                </div>
                <div>
                  <div className="recommend-title">Boost Success Rates:</div>
                  <div>Perfect your interview skills and land the job.</div>
                </div>
              </div>
              <button className="btn btn-lime" type="button">
                Start Interview
              </button>
            </div>

            <div className="detail-actions">
              <button className="btn btn-ghost" type="button">
                Mock Interview
              </button>
              <button className="btn btn-lime" type="button">
                Apply
              </button>
            </div>
          </section>

          <section className="section">
            <div className="section-title">Qualification</div>
            <p style={{ fontSize: 13, color: "#4b5563", marginBottom: 12 }}>
              Discover how your skills align with the requirements of this position. Below is a detailed list
              of the essential skills needed for the role.
            </p>
            <div className="skills">
              {detail.skills.map((skill) => (
                <span className="skill-chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section-title">Required</div>
            <div className="section-list">
              {detail.required.map((item) => (
                <div key={item}>• {item}</div>
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section-title">Preferred</div>
            <div className="section-list">
              {detail.preferred.map((item) => (
                <div key={item}>• {item}</div>
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section-title">Responsibilities</div>
            <div className="section-list">
              {detail.responsibilities.map((item) => (
                <div key={item}>• {item}</div>
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section-title">Benefits</div>
            <div className="section-list">
              {detail.benefits.map((item) => (
                <div key={item}>• {item}</div>
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section-title">Company</div>
            <div className="company-card">
              <div className="company-banner" />
              <strong>{detail.company}</strong>
              <div style={{ fontSize: 12, color: "#6b7285" }}>Founded in 1990 · 1001-5000 employees</div>
              <p>{detail.companyAbout}</p>
            </div>
          </section>
        </div>
        <RecommendationPanel />
      </section>
    </main>
  );
}
