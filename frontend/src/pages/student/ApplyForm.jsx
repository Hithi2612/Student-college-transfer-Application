import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ApplyForm() {
  const [form, setForm] = useState({
    course: "",
    college: "",
    reason: "",
    file: null,
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("course", form.course);
    formData.append("college", form.college);
    formData.append("reason", form.reason);
    formData.append("file", form.file);

    try {
      const res = await fetch("http://localhost:5000/api/apps", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.msg);
      setMessage("Application submitted successfully ✅");
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 pt-24 px-6">
      <Card className="w-[500px] shadow-md border border-neutral-200">
        <CardContent className="p-8 space-y-6">
          <h2 className="text-2xl font-semibold text-center text-neutral-800">
            Apply for Transfer Certificate
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input name="course" placeholder="Course" onChange={handleChange} required />
            <Input name="college" placeholder="College" onChange={handleChange} required />
            <Input name="reason" placeholder="Reason for Transfer" onChange={handleChange} required />
            <Input type="file" name="file" accept="application/pdf" onChange={handleChange} required />

            {message && <p className="text-center text-sm text-green-700">{message}</p>}
            <Button type="submit" className="w-full">Submit Application</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}