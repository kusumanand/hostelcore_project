"use client";

import { useState, useRef } from "react";
import {
  Download,
  Upload,
  FileSpreadsheet,
  FileJson,
  Printer,
  Loader2,
} from "lucide-react";
import {
  downloadCSV,
  downloadJSON,
  printReport,
  importFromCSV,
  importFromJSON,
} from "@/lib/utils/report-utils";

interface ReportAction {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
}

interface ReportHeaderProps {
  title: string;
  description?: string;
  /**
   * Provide data to enable CSV / JSON export buttons.
   */
  exportData?: Record<string, unknown>[];
  /**
   * Additional action buttons (e.g. "Generate Report").
   */
  actions?: ReportAction[];
  /**
   * Callback when data is imported.
   */
  onImport?: (data: Record<string, unknown>[]) => void;
  /**
   * Custom filename for downloads.
   */
  filename?: string;
  children?: React.ReactNode;
}

export default function ReportHeader({
  title,
  description,
  exportData,
  actions = [],
  onImport,
  filename = "report",
  children,
}: ReportHeaderProps) {
  const [importing, setImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showImportMenu, setShowImportMenu] = useState(false);

  const handleExportCSV = () => {
    if (!exportData?.length) return;
    downloadCSV(exportData as Record<string, unknown>[], filename);
  };

  const handleExportJSON = () => {
    if (!exportData?.length) return;
    downloadJSON(exportData, filename);
  };

  const handlePrint = () => {
    printReport(title);
  };

  const handleFileImport = async (file: File) => {
    if (!onImport) return;
    setImporting(true);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase();
      if (ext === "csv") {
        const data = await importFromCSV(file);
        onImport(data);
      } else if (ext === "json") {
        const data = await importFromJSON<Record<string, unknown>[]>(file);
        onImport(data);
      }
    } catch (err) {
      console.error("Import failed:", err);
    } finally {
      setImporting(false);
      setShowImportMenu(false);
    }
  };

  const triggerFileInput = (accept: string) => {
    if (fileInputRef.current) {
      fileInputRef.current.accept = accept;
      fileInputRef.current.click();
    }
  };

  return (
    <div className="mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            {title}
          </h1>
          {description && (
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Custom action buttons */}
          {actions.map((action, idx) => (
            <button
              key={idx}
              onClick={action.onClick}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              {action.icon}
              {action.label}
            </button>
          ))}

          {/* Export buttons */}
          {exportData && exportData.length > 0 && (
            <>
              <button
                onClick={handleExportCSV}
                title="Export as CSV"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <FileSpreadsheet size={14} />
                CSV
              </button>
              <button
                onClick={handleExportJSON}
                title="Export as JSON"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <FileJson size={14} />
                JSON
              </button>
            </>
          )}

          {/* Print */}
          <button
            onClick={handlePrint}
            title="Print"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <Printer size={14} />
            Print
          </button>

          {/* Import */}
          {onImport && (
            <div className="relative">
              <button
                onClick={() => setShowImportMenu(!showImportMenu)}
                disabled={importing}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                {importing ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Upload size={14} />
                )}
                Import
              </button>
              {showImportMenu && (
                <div className="absolute right-0 mt-1 w-36 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-10">
                  <button
                    onClick={() => triggerFileInput(".csv")}
                    className="w-full text-left px-3 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-t-lg"
                  >
                    Import CSV
                  </button>
                  <button
                    onClick={() => triggerFileInput(".json")}
                    className="w-full text-left px-3 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-b-lg"
                  >
                    Import JSON
                  </button>
                </div>
              )}
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileImport(file);
              e.target.value = "";
            }}
          />
        </div>
      </div>

      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}