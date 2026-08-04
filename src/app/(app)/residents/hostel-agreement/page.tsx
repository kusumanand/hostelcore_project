"use client";

import { useState } from "react";
import {
  FileText,
  Upload,
  Download,
  Trash2,
  Eye,
  X,
  ExternalLink,
} from "lucide-react";

import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import { useAuth } from "@/lib/auth/auth-context";

type AgreementType =
  | "student"
  | "staff"
  | "parent"
  | "other";

interface AgreementFile {
  id: string;
  type: AgreementType;
  fileName: string;
  uploadedDate: string;
  uploadedBy: string;
  fileUrl: string;
}

const agreementTypeLabels: Record<AgreementType, string> = {
  student: "Student Agreement",
  staff: "Staff Agreement",
  parent: "Parent / Guardian Agreement",
  other: "Other Agreement",
};

export default function HostelAgreementPage() {
  const { user } = useAuth();

  const isAdmin =
    user?.role === "super_admin" ||
    user?.role === "hostel_admin";

  const [selectedAgreementType, setSelectedAgreementType] =
    useState<AgreementType>("student");

  const [previewAgreement, setPreviewAgreement] =
    useState<AgreementFile | null>(null);

  const [agreements, setAgreements] = useState<AgreementFile[]>([
    {
      id: "1",
      type: "student",
      fileName: "Student_Agreement_2026.pdf",
      uploadedDate: "18 Jul 2026",
      uploadedBy: "Admin",
      fileUrl: "/agreements/Student_Agreement_2026.pdf",
    },
    {
      id: "2",
      type: "parent",
      fileName: "Parent_Agreement_2026.pdf",
      uploadedDate: "18 Jul 2026",
      uploadedBy: "Admin",
      fileUrl: "/agreements/Parent_Agreement_2026.pdf",
    },
  ]);

  const currentAgreement = agreements.find(
    (item) => item.type === selectedAgreementType
  );

  const handleUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file || !isAdmin) return;

    const newAgreement: AgreementFile = {
      id: Date.now().toString(),
      type: selectedAgreementType,
      fileName: file.name,
      uploadedDate: new Date().toLocaleDateString("en-IN"),
      uploadedBy: user?.name ?? "Admin",
      fileUrl: URL.createObjectURL(file),
    };

    setAgreements((prev) => [
      ...prev.filter(
        (a) => a.type !== selectedAgreementType
      ),
      newAgreement,
    ]);
  };

  const handleDelete = () => {
    if (!currentAgreement) return;

    if (
      !window.confirm(
        "Delete this agreement permanently?"
      )
    )
      return;

    setAgreements((prev) =>
      prev.filter(
        (a) => a.type !== selectedAgreementType
      )
    );

    setPreviewAgreement(null);
  };

  const handleDownload = (
    agreement: AgreementFile
  ) => {
    const link = document.createElement("a");
    link.href = agreement.fileUrl;
    link.download = agreement.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-6">

      <WelcomeHeader subtitle="HostelCore · Residents · Hostel Agreement" />

      {isAdmin && (
        <section className="card overflow-hidden">

          <div className="border-b border-slate-100 dark:border-navy-700/60 p-4">

            <h2 className="text-lg font-semibold">
              Manage Agreements
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Upload hostel agreements for students,
              parents and staff.
            </p>

          </div>

          <div className="space-y-5 p-5">

            <div>

              <label className="mb-2 block text-sm font-medium">
                Agreement Type
              </label>

              <select
                value={selectedAgreementType}
                onChange={(e) =>
                  setSelectedAgreementType(
                    e.target.value as AgreementType
                  )
                }
                className="w-full rounded-lg border px-3 py-2 dark:bg-navy-800"
              >
                {Object.entries(
                  agreementTypeLabels
                ).map(([value, label]) => (
                  <option
                    key={value}
                    value={value}
                  >
                    {label}
                  </option>
                ))}
              </select>

            </div>

            <div className="rounded-xl border-2 border-dashed border-slate-300 p-8 text-center">

              <input
                id="agreement-upload"
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={handleUpload}
              />

              <label
                htmlFor="agreement-upload"
                className="cursor-pointer"
              >

                <Upload
                  size={34}
                  className="mx-auto text-gold mb-3"
                />

                <p className="font-semibold">
                  Upload{" "}
                  {
                    agreementTypeLabels[
                      selectedAgreementType
                    ]
                  }
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  PDF only
                </p>

              </label>

            </div>

            {currentAgreement ? (

              <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 dark:bg-emerald-500/10">

                <div className="flex items-center justify-between">

                  <div className="flex gap-3">

                    <FileText className="text-emerald-600" />

                    <div>

                      <h3 className="font-semibold">
                        {currentAgreement.fileName}
                      </h3>

                      <p className="text-xs text-slate-500">
                        Uploaded on{" "}
                        {
                          currentAgreement.uploadedDate
                        }
                      </p>

                      <p className="text-xs text-slate-500">
                        By{" "}
                        {
                          currentAgreement.uploadedBy
                        }
                      </p>

                    </div>

                  </div>

                  <div className="flex gap-2">

                    <button
                      onClick={() =>
                        setPreviewAgreement(
                          currentAgreement
                        )
                      }
                      className="rounded-lg bg-blue-100 p-2"
                    >
                      <Eye size={18} />
                    </button>

                    <button
                      onClick={() =>
                        handleDownload(
                          currentAgreement
                        )
                      }
                      className="rounded-lg bg-emerald-100 p-2"
                    >
                      <Download size={18} />
                    </button>

                    <button
                      onClick={handleDelete}
                      className="rounded-lg bg-red-100 p-2"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </div>

              </div>

            ) : (

              <div className="rounded-xl border border-amber-300 bg-amber-50 p-4">

                <p className="text-sm text-amber-700">
                  No agreement uploaded for{" "}
                  <strong>
                    {
                      agreementTypeLabels[
                        selectedAgreementType
                      ]
                    }
                  </strong>
                </p>

              </div>

            )}

          </div>

        </section>
      )}

      {/* Available Agreements */}

      <section className="card overflow-hidden">

        <div className="border-b p-4">

          <h2 className="text-lg font-semibold">
            Available Agreements
          </h2>

          <p className="text-xs text-slate-500 mt-1">
            View or download the latest hostel
            agreements.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5">

          {Object.entries(agreementTypeLabels).map(
            ([type, label]) => {

              const agreement = agreements.find(
                (item) => item.type === type
              );

                          return (
                <div
                  key={type}
                  className="rounded-xl border border-slate-200 dark:border-navy-600 p-4 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between">

                    <div className="flex gap-3">

                      <div className="rounded-lg bg-slate-100 dark:bg-navy-700 p-3">
                        <FileText
                          size={22}
                          className="text-gold"
                        />
                      </div>

                      <div>

                        <h3 className="font-semibold text-slate-800 dark:text-white">
                          {label}
                        </h3>

                        {agreement ? (
                          <>
                            <p className="mt-1 text-sm text-slate-500">
                              {agreement.fileName}
                            </p>

                            <p className="text-xs text-slate-400">
                              Uploaded on {agreement.uploadedDate}
                            </p>

                            <p className="text-xs text-slate-400">
                              By {agreement.uploadedBy}
                            </p>
                          </>
                        ) : (
                          <p className="mt-2 text-sm text-red-500">
                            Agreement not uploaded
                          </p>
                        )}

                      </div>

                    </div>

                    {agreement && (

                      <div className="flex gap-2">

                        <button
                          onClick={() =>
                            setPreviewAgreement(agreement)
                          }
                          className="rounded-lg bg-blue-100 hover:bg-blue-200 p-2 transition"
                        >
                          <Eye
                            size={18}
                            className="text-blue-600"
                          />
                        </button>

                        <button
                          onClick={() =>
                            handleDownload(agreement)
                          }
                          className="rounded-lg bg-emerald-100 hover:bg-emerald-200 p-2 transition"
                        >
                          <Download
                            size={18}
                            className="text-emerald-600"
                          />
                        </button>

                      </div>

                    )}

                  </div>

                </div>
              );
            })}
        </div>

      </section>

      {/* PDF Viewer */}

      {previewAgreement && (

        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center">

          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-[95vw] h-[92vh] overflow-hidden flex flex-col">

            <div className="flex items-center justify-between border-b border-slate-200 dark:border-navy-700 p-4">

              <div>

                <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                  {previewAgreement.fileName}
                </h2>

                <p className="text-xs text-slate-500 mt-1">
                  Uploaded by {previewAgreement.uploadedBy}
                </p>

                <p className="text-xs text-slate-500">
                  {previewAgreement.uploadedDate}
                </p>

              </div>

              <div className="flex items-center gap-2">

                <button
                  onClick={() =>
                    handleDownload(previewAgreement)
                  }
                  className="rounded-lg bg-emerald-100 hover:bg-emerald-200 p-2 transition"
                >
                  <Download
                    size={20}
                    className="text-emerald-700"
                  />
                </button>

                <a
                  href={previewAgreement.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-blue-100 hover:bg-blue-200 p-2 transition"
                >
                  <ExternalLink
                    size={20}
                    className="text-blue-700"
                  />
                </a>

                <button
                  onClick={() =>
                    setPreviewAgreement(null)
                  }
                  className="rounded-lg bg-red-100 hover:bg-red-200 p-2 transition"
                >
                  <X
                    size={20}
                    className="text-red-600"
                  />
                </button>

              </div>

            </div>

            <iframe
              src={previewAgreement.fileUrl}
              title="Agreement PDF"
              className="flex-1 w-full"
            />

          </div>

        </div>

      )}

    </main>
  );
}