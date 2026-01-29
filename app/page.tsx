import JobBoard from "@/components/JobBoard";
import RightPanel from "@/components/RightPanel";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <main className="app-shell">
      <section className="layout">
        <Sidebar />
        <JobBoard />
        <RightPanel />
      </section>
    </main>
  );
}
