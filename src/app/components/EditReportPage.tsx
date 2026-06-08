import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Upload } from "lucide-react";
import { storage } from "../utils/storage";
import { toast } from "sonner";

export default function EditReportPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [date, setDate] = useState("");
  const [activity, setActivity] = useState("");
  const [description, setDescription] = useState("");
  const [fileName, setFileName] = useState("");
  const [status, setStatus] = useState<"Draft" | "Submitted">("Draft");
  const studentName = localStorage.getItem("studentName") || "";

  useEffect(() => {
    if (id) {
      const report = storage.getReportById(id);
      if (report) {
        setDate(report.date);
        setActivity(report.activity);
        setDescription(report.description);
        setFileName(report.document);
        setStatus(report.status);
      } else {
        toast.error("Report not found");
        navigate("/reports");
      }
    }
  }, [id, navigate]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleSaveDraft = () => {
    if (!date || !activity || !description) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (id) {
      const report = storage.getReportById(id);
      if (report) {
        storage.saveReport({
          ...report,
          date,
          activity,
          description,
          document: fileName || "No document",
          status: "Draft",
        });
        toast.success("Report updated as draft!");
        navigate("/reports");
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (id) {
      const report = storage.getReportById(id);
      if (report) {
        storage.saveReport({
          ...report,
          date,
          activity,
          description,
          document: fileName || "No document",
          status: "Submitted",
        });
        toast.success("Report updated successfully!");
        navigate("/reports");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-purple-600 text-white px-6 py-6">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate("/reports")}
            className="p-2 hover:bg-purple-700 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl">Edit Report</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="date" className="block text-sm mb-2 text-gray-700">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label htmlFor="activity" className="block text-sm mb-2 text-gray-700">
                Activity Title <span className="text-red-500">*</span>
              </label>
              <input
                id="activity"
                type="text"
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Enter activity title"
                required
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm mb-2 text-gray-700">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                placeholder="Describe your activity in detail"
                required
              />
            </div>

            <div>
              <label htmlFor="document" className="block text-sm mb-2 text-gray-700">
                Upload Document (Optional)
              </label>
              <div className="relative">
                <input
                  id="document"
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".pdf,.doc,.docx"
                />
                <label
                  htmlFor="document"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 transition-colors cursor-pointer"
                >
                  <Upload className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-600">
                    {fileName || "Click to upload file"}
                  </span>
                </label>
              </div>
              <p className="text-sm text-gray-500 mt-2">Supported formats: PDF, DOC, DOCX</p>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg transition-colors"
              >
                Save Draft
              </button>
              <button
                type="submit"
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg transition-colors"
              >
                Submit Report
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
