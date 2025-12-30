import UploadCard from "../components/UploadCard";
import NodeHealth from "../components/NodeHealth";
import FileList from "../components/FileList";
import ShardMap from "../components/ShardMap";
import Card from "../components/Card";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top, #020617, #000)",
        padding: "40px",
        color: "#e5e7eb",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          fontWeight: 700,
          marginBottom: "32px",
          textAlign: "center",
        }}
      >
        🚀 OSS Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "24px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <Card title="📤 Upload File">
          <UploadCard />
        </Card>

        <Card title="💓 Node Health">
          <NodeHealth />
        </Card>

        <Card title="🧩 Shard Distribution">
          <ShardMap />
        </Card>

        <Card title="📁 Stored Files">
          <FileList />
        </Card>
      </div>
    </main>
  );
}
