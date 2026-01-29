export default function RightPanel() {
  return (
    <aside className="right-panel">
      <div className="panel-card">
        <div className="panel-title">Ace Your Interviews with AI-Powered Mock Sessions!</div>
        <p className="panel-list">
          Struggling with interview nerves or unsure how to prepare? Let our cutting-edge AI mock interviews
          help you shine!
        </p>
        <div className="panel-title">Why Choose Our AI Mock Interviews?</div>
        <div className="panel-list">
          <div>• Job-specific simulations tailored to your target role.</div>
          <div>• Actionable feedback with step-by-step improvements.</div>
          <div>• Boost your confidence with targeted practice.</div>
        </div>
        <button className="panel-cta" type="button">
          Mock Interview
        </button>
      </div>
      <div className="recommend-card">
        <strong>Maximize your interview success</strong>
        <div className="panel-list">
          <div>Job-specific simulations</div>
          <div>Actionable feedback</div>
          <div>Boost success rates</div>
        </div>
        <button className="btn btn-lime" type="button">
          Start Interview
        </button>
      </div>
    </aside>
  );
}
