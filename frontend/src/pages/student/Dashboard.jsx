import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    course: "",
    college: "",
    reason: "",
    file: null,
  });

  const token = localStorage.getItem("token");

  // Fetch all applications for logged-in student
  const fetchApplications = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/apps/mine", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setApplications(data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // Handle input
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "file") setForm({ ...form, file: files[0] });
    else setForm({ ...form, [name]: value });
  };

  // Handle submit (upload file)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("course", form.course);
      formData.append("college", form.college);
      formData.append("reason", form.reason);
      formData.append("file", form.file);

      const res = await fetch("http://localhost:5000/api/apps", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ Application submitted successfully!");
        setForm({ course: "", college: "", reason: "", file: null });
        fetchApplications();
      } else {
        alert(data.msg || "❌ Upload failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 px-6 py-10">
      <h1 className="text-3xl font-bold mb-6 text-neutral-800">
        🎓 Student Dashboard
      </h1>

      {/* Upload Form */}
      <Card className="max-w-2xl mx-auto mb-8">
        <CardHeader>
          <CardTitle>Submit New Application</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              name="course"
              placeholder="Enter your course"
              value={form.course}
              onChange={handleChange}
              required
            />
            <Input
              name="college"
              placeholder="Enter your college name"
              value={form.college}
              onChange={handleChange}
              required
            />
            <Input
              name="reason"
              placeholder="Reason for TC"
              value={form.reason}
              onChange={handleChange}
              required
            />
            <Input
              type="file"
              name="file"
              accept=".pdf,.jpg,.png"
              onChange={handleChange}
              required
            />
            <Button type="submit" disabled={loading}>
              {loading ? "Uploading..." : "Submit Application"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Application List */}
      <h2 className="text-2xl font-semibold mb-3 text-neutral-700">
        Your Applications
      </h2>

      {applications.length === 0 ? (
        <p className="text-neutral-500">No applications found.</p>
      ) : (
        <div className="grid gap-4 max-w-4xl">
          {applications.map((app) => (
            <Card key={app._id} className="border border-neutral-200">
              <CardContent className="py-4">
                <p>
                  <strong>Course:</strong> {app.course}
                </p>
                <p>
                  <strong>College:</strong> {app.college}
                </p>
                <p>
                  <strong>Reason:</strong> {app.reason}
                </p>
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
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
