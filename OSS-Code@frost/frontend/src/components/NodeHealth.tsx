import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function NodeHealth() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    api.get("/status").then(res => setData(res.data));
  }, []);

  if (!data) return null;

  return (
    <div className="card">
      <h3>🛰 Node Health</h3>
      <p>Healthy: <b>{data.healthy_nodes}</b></p>
      <p>Failed: <b>{data.failed_nodes}</b></p>
    </div>
  );
}
