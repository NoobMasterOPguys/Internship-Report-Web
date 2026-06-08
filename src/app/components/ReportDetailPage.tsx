import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, FileText, Edit, Trash2 } from "lucide-react";
import { storage } from "../utils/storage";
import { Report } from "../types/report";
import { toast } from "sonner";

export default function ReportDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [report, setReport] = useState<Report | null>(null);

  useEffect(() => {
    if (id) {
      const foundReport = storage.getReportById(id);
      if (foundReport) {
        setReport(foundReport);
      } else {
        toast.error("Report not found");
        navigate("/reports");
      }
    }
  }, [id, navigate]);

  const handleEdit = () => {
    navigate(`/edit-report/${id}`);
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this report?")) {
      if (id) {
        storage.deleteReport(id);
        toast.success("Report deleted successfully!");
        navigate("/reports");
      }
    }
  };

  if (!report) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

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
          <h1 className="text-2xl">Report Detail</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-2">Date</p>
            <p className="text-lg text-gray-900">{report.date}</p>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-2">Activity Title</p>
            <h2 className="text-2xl text-gray-900">{report.activity}</h2>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-2">Description</p>
            <p className="text-gray-700 leading-relaxed">{report.description}</p>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-3">Attached Document</p>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <FileText className="w-5 h-5 text-purple-600" />
              <span className="text-gray-700">{report.document}</span>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-sm text-gray-500 mb-2">Status</p>
            <span
              className={`inline-block px-4 py-2 rounded-full text-sm ${
                report.status === "Submitted"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {report.status}
            </span>
          </div>

          <div className="flex gap-4 pt-6 border-t border-gray-200">
            <button
              onClick={() => navigate("/reports")}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleEdit}
              className="flex-1 flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg transition-colors"
            >
              <Edit className="w-4 h-4" />
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
