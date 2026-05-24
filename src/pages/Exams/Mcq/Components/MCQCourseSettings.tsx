import React, { useState, useEffect } from "react";

interface CourseType {
  id: number;
  name: string;
}

interface MCQCourseSettingsProps {
  /** Called whenever the selected course IDs change */
  onSelectionChange: (selectedIds: number[]) => void;
}

const MCQCourseSettings: React.FC<MCQCourseSettingsProps> = ({
  onSelectionChange,
}) => {
  const [courseTypes, setCourseTypes] = useState<CourseType[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  /* ── Fetch available course types ───────────────────────────────── */
  useEffect(() => {
    const fetchCourseTypes = async () => {
      try {
        const adminToken = localStorage.getItem("adminToken");
        const headers: Record<string, string> = {
          "Content-Type": "application/json",
        };
        if (adminToken) {
          headers["Authorization"] = `Bearer ${adminToken}`;
        }

        const response = await fetch(
          "http://192.168.0.161:9000/admin/catalog/course-types",
          { method: "GET", headers }
        );

        if (response.ok) {
          const data = await response.json();
          setCourseTypes(Array.isArray(data) ? data : []);
        } else {
          console.error("Failed to fetch course types:", response.status);
          setCourseTypes([
            { id: 1, name: "Python" },
            { id: 2, name: "Java" },
            { id: 3, name: "C++" },
            { id: 4, name: "JavaScript" },
          ]);
        }
      } catch (error) {
        console.error("Error fetching course types:", error);
        setCourseTypes([
          { id: 1, name: "Python" },
          { id: 2, name: "Java" },
          { id: 3, name: "C++" },
          { id: 4, name: "JavaScript" },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCourseTypes();
  }, []);

  /* ── Toggle a course selection ──────────────────────────────────── */
  const handleToggle = (courseId: number) => {
    setSelectedIds((prev) => {
      const next = prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId];
      onSelectionChange(next);   // notify parent immediately
      return next;
    });
  };

  /* ── Render ─────────────────────────────────────────────────────── */
  return (
    <div className="rounded-[16px] border border-[#e1e3ea] bg-white p-4 sm:p-5">
      <h2 className="text-[22px] font-semibold text-[#1f2937] mb-2">
        Attach Exams to Courses
      </h2>
      <p className="text-[13px] text-[#6b7280] mb-6">
        Select the courses this exam will be attached to when published.
      </p>

      {loading ? (
        <div className="flex items-center gap-2 py-4 text-[14px] text-[#6b7280]">
          <svg
            className="animate-spin h-4 w-4 text-[#4F39F6]"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
          Loading course types...
        </div>
      ) : courseTypes.length === 0 ? (
        <p className="text-[14px] text-[#6b7280]">No course types found.</p>
      ) : (
        <div className="flex flex-wrap gap-10">
          {courseTypes.map((course) => (
            <label
              key={course.id}
              className="flex items-center gap-3 text-[#374151] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedIds.includes(course.id)}
                onChange={() => handleToggle(course.id)}
                className="w-5 h-5 rounded-md border-[#d1d5db] accent-blue-600"
              />
              <span className="text-[14px] font-medium">{course.name}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default MCQCourseSettings;
