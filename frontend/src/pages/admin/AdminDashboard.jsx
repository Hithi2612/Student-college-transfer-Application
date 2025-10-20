import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function AdminDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  // 🔹 Fetch all applications
  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/apps", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setApplications(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // 🔹 Update application status
  const updateStatus = async (id, status, adminComment = "") => {
    try {
      const res = await fetch(`http://localhost:5000/api/apps/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status, adminComment }),
      });
      if (res.ok) {
        fetchApplications();
      } else {
        const data = await res.json();
        alert(data.msg || "Error updating status");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 px-6 py-10">
      <h1 className="text-3xl font-bold mb-6 text-neutral-800">
        🧑‍💼 Admin Dashboard
      </h1>

      {loading ? (
        <p className="text-neutral-600">Loading applications...</p>
      ) : applications.length === 0 ? (
        <p className="text-neutral-500">No applications found.</p>
      ) : (
        <div className="grid gap-4 max-w-6xl">
          {applications.map((app) => (
            <Card key={app._id} className="border border-neutral-200">
              <CardHeader>
                <CardTitle>
                  {app.studentName || "Unknown Student"}{" "}
                  <span className="text-sm text-neutral-500">
                    ({app.studentEmail})
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p><strong>Course:</strong> {app.course}</p>
                <p><strong>College:</strong> {app.college}</p>
                <p><strong>Reason:</strong> {app.reason}</p>

                {app.files?.[0]?.url && (
                  <p>
                    <a
                      href={app.files[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      View Uploaded File
                    </a>
                  </p>
                )}

                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className={`font-semibold ${
                      app.status === "approved"
                        ? "text-green-600"
                        : app.status === "rejected"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {app.status.toUpperCase()}
                  </span>
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  <Button
                    onClick={() => updateStatus(app._id, "processing")}
                    variant="outline"
                  >
                    Processing
                  </Button>
                  <Button
                    onClick={() => updateStatus(app._id, "approved")}
                    className="bg-green-700 hover:bg-green-600 text-white"
                  >
                    Approve
                  </Button>
                  <Button
                    onClick={() => updateStatus(app._id, "rejected")}
                    className="bg-red-700 hover:bg-red-600 text-white"
                  >
                    Reject
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
