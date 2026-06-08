import { useNavigate } from "react-router";
import { FileText, Plus, LogOut } from "lucide-react";

export default function DashboardPage() {
  const navigate = useNavigate();
  const studentName = localStorage.getItem("studentName") || "Student";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("studentName");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-purple-600 text-white px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl mb-2">Welcome, {studentName}</h1>
          <p className="text-purple-100">Class: XI RPL</p>
          <p className="text-purple-100 mt-1">Internship Report System</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => navigate("/reports")}
            className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-md transition-shadow text-left"
          >
            <FileText className="w-12 h-12 text-purple-600 mb-4" />
            <h2 className="text-xl mb-2 text-gray-900">My Reports</h2>
            <p className="text-gray-600 text-sm">View all your internship reports</p>
          </button>

          <button
            onClick={() => navigate("/add-report")}
            className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-md transition-shadow text-left"
          >
            <Plus className="w-12 h-12 text-orange-500 mb-4" />
            <h2 className="text-xl mb-2 text-gray-900">Add Report</h2>
            <p className="text-gray-600 text-sm">Create a new internship report</p>
          </button>

          <button
            onClick={handleLogout}
            className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-md transition-shadow text-left"
          >
            <LogOut className="w-12 h-12 text-gray-600 mb-4" />
            <h2 className="text-xl mb-2 text-gray-900">Logout</h2>
            <p className="text-gray-600 text-sm">Sign out of your account</p>
          </button>
        </div>
      </div>
    </div>
  );
}
