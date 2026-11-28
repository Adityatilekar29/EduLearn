
import React, { useEffect, useState } from "react";
import { Award, Download } from "lucide-react";
import { jsPDF } from "jspdf";
import AuthUser from "../../Auth/AuthUser";

export default function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  const { http } = AuthUser();

  // Fetch certificates
  const getCertificates = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await http.get("/certificates/get/my-certificates", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Certificates fetched successfully:", res.data);
      setCertificates(res.data.certificates || []);
    } catch (error) {
      console.error(
        "Failed to fetch certificates:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCertificates();
  }, []);

  // Download PDF
  const downloadPDF = (certificate) => {
    const pdf = new jsPDF();

    const studentName =
      certificate.student?.name || certificate.studentName || "Student";

    const courseName =
      certificate.course?.title || certificate.courseName || "Course";

    const issueDate = certificate.issueDate
      ? new Date(certificate.issueDate).toLocaleDateString("en-IN")
      : certificate.createdAt
        ? new Date(certificate.createdAt).toLocaleDateString("en-IN")
        : "N/A";

    pdf.text("Certificate of Completion", 20, 25);
    pdf.text("This certificate is awarded to:", 20, 45);
    pdf.text(studentName, 20, 60);
    pdf.text("For completing the course:", 20, 80);
    pdf.text(courseName, 20, 95);
    pdf.text("Issued on: " + issueDate, 20, 115);
    pdf.text("Certificate ID: " + certificate._id, 20, 130);

    pdf.save("Certificate.pdf");

    console.log("Certificate PDF downloaded successfully.");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          My Certificates
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          View, download, and share your earned course completion certificates
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading certificates...</p>
      ) : certificates.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 text-sm text-slate-500">
          No certificates available yet. Complete a course to earn your certificate.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((certificate) => {
            const courseName =
              certificate.course?.title ||
              certificate.courseName ||
              "Course";

            const studentName =
              certificate.student?.name ||
              certificate.studentName ||
              "Student";

            const issueDate = certificate.issueDate
              ? new Date(certificate.issueDate).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
              : certificate.createdAt
                ? new Date(certificate.createdAt).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
                : "Date unavailable";

            return (
              <div
                key={certificate._id}
                className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-5"
              >
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                    <Award className="w-7 h-7" />
                  </div>

                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full">
                    Verified
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">
                    {courseName}
                  </h3>

                  <p className="text-xs text-slate-500">
                    Issued to:{" "}
                    <span className="font-semibold text-slate-700">
                      {studentName}
                    </span>
                  </p>

                  <p className="text-[11px] text-slate-400">
                    Issued on: {issueDate} • Credential ID:{" "}
                    {certificate.certificateNumber || certificate._id}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => downloadPDF(certificate)}
                    className="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
