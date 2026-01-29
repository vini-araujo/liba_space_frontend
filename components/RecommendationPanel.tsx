const metrics = [
  { label: "Education", value: 93 },
  { label: "Work Exp", value: 80 },
  { label: "Skills", value: 93 },
  { label: "Exp. Level", value: 44 }
];

export default function RecommendationPanel() {
  return (
    <aside className="right-panel">
      <div className="panel-card">
        <div className="panel-title">Why is this job a good fit for me?</div>
        <div className="panel-list recommendation-list">
          <div className="fit-grid">
            {metrics.map((metric) => (
              <div className="fit-card" key={metric.label}>
                <div className="fit-value">{metric.value}%</div>
                <div className="fit-label">{metric.label}</div>
              </div>
            ))}
          </div>
          <div>
            <strong>Relevant Experience</strong>
            <p>
              Your UX background is relevant as a UI/UX Designer, Interaction Designer, and User Research
              Specialist. Your role at Shell aligns with designing interactive elements for digital products.
            </p>
          </div>
          <div>
            <strong>Seniority</strong>
            <p>
              You have assessed over eight years of relevant experience, meeting the mid-level seniority
              requirement for the role.
            </p>
          </div>
          <div>
            <strong>Education</strong>
            <p>
              While you hold a Master&apos;s degree in Interaction Design, this role considers experience in
              Computer Science, Software Engineering, or Information Science as a plus.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
