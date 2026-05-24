import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentProfile from "./StudentProfile";
import { resultsData } from "../../data/resultsData";

import {
  FiUsers,
  FiTrendingUp,
  FiBookOpen,
  FiCalendar,
  FiSearch,
  FiFilter,
  FiDownload,
  FiEye,
  FiEdit,
  FiTrash2,
} from "react-icons/fi";

type Student = {
  id: number;
  name: string;

  email: string;

  initials: string;

  course: string;

  year: string;

  registered: string;

  exams: number;

  avg: number;

  status: "Active" | "Inactive";
};

const stats = [
  {
    title: "Total Students",

    value: "8",

    change: "12%",

    icon: <FiUsers className="text-xl sm:text-xl md:text-2xl lg:text-2xl" />,

    bg: "bg-gradient-to-r from-purple-500 to-indigo-600",
  },

  {
    title: "Active Students",
    value: "7",
    change: "8%",
    icon: <FiBookOpen className="text-xl sm:text-xl md:text-2xl lg:text-2xl" />,
    bg: "bg-gradient-to-r from-green-500 to-emerald-600",
  },

  {
    title: "Average Score",
    value: "84%",
    change: "5%",
    icon: (
      <FiTrendingUp className="text-xl sm:text-xl md:text-2xl lg:text-2xl" />
    ),
    bg: "bg-gradient-to-r from-blue-500 to-cyan-600",
  },

  {
    title: "Avg Exams/Student",
    value: "10",
    change: "3%",
    icon: <FiCalendar className="text-xl sm:text-xl md:text-2xl lg:text-2xl" />,
    bg: "bg-gradient-to-r from-pink-500 to-purple-600",
  },
];

const students: Student[] = resultsData.map((result, index) => ({
  id: result.id,
  name: result.name,
  email: result.email,
  initials: result.name
    .split(" ")
    .map((n) => n[0])
    .join(""),
  course: result.course,
  year: `Year ${Math.floor(Math.random() * 4) + 1}`, // Random year 1-4
  registered: "2025-09-15", // Default registration date
  exams: Math.floor(Math.random() * 15) + 5, // Random exams 5-20
  avg: result.percent,
  status:
    result.status === "Pass" ? "Active" : ("Inactive" as "Active" | "Inactive"),
}));
const getScoreColor = (score: number) => {
  if (score >= 90) return "text-green-600";
  if (score >= 80) return "text-blue-600";
  if (score >= 75) return "text-yellow-500";
  return "text-red-500";
};

const Page: React.FC = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const navigate = useNavigate();

  const handleViewStudent = (student: Student) => {
    // Navigate to student profile route instead of showing inline
    navigate(`/student/${student.id}`);
    // Scroll to top when viewing student profile
    window.scrollTo(0, 0);
  };
  return (
    <div className="bg-[#F5F3FF] min-h-screen p-4 md:p-6 space-y-6">
      {selectedStudent ? (
        <StudentProfile
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      ) : (
        <>
          {/* HEADER */}

          <div>
            <h1 className="text-3xl font-[inter,sans-serif]  text-gray-800 tracking-[1px] font-semibold">
              Students Management
            </h1>
            <p className="text-gray-700 text-base font-[inter,sans-serif] font-normal font-weight-400">
              Manage all registered students on the platform
            </p>
          </div>
          {/* STATS */}

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {stats.map((s, i) => {
              let changeColor = "text-indigo-600 p-2";

              if (i === 0) changeColor = "text-purple-600 font-bold";
              else if (i === 1) changeColor = "text-green-600 font-bold";
              else if (i === 2) changeColor = "text-blue-600 font-bold";
              else if (i === 3) changeColor = "text-pink-600 font-bold";

              return (
                <div
                  key={i}
                  className="bg-white border rounded-2xl p-3 sm:p-4 shadow-sm flex flex-col justify-between shadow-lg border-[#F5F3FF] border-[2px] h-full"
                >
                  <div className="flex justify-between items-start">
                    <div
                      className={`w-8 h-8 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-white ${s.bg}`}
                    >
                      <div className="text-sm sm:text-lg">{s.icon}</div>
                    </div>
                    <span
                      className={`text-xs sm:text-sm ${changeColor} flex items-center gap-1 flex-shrink-0`}
                    >
                      <FiTrendingUp size={12} className="sm:size-4" />{" "}
                      {s.change}
                    </span>
                  </div>
                  <div className="mt-2 sm:mt-3">
                    <p className="text-gray-600 text-xs sm:text-sm font-roboto font-weight-400 leading-tight">
                      {s.title}
                    </p>
                    <h2 className="text-lg sm:text-4xl font-bold font-inter font-weight-700 leading-none mt-1">
                      {s.value}
                    </h2>
                  </div>
                </div>
              );
            })}
          </div>
          {/* SEARCH BAR */}

          <div className="bg-white border rounded-2xl p-3 sm:p-4 flex flex-col md:flex-row gap-3 sm:gap-4 items-center justify-between shadow-lg border-[#F5F3FF] border-[2px] h-auto md:h-[110px]">
            <div className="flex items-center gap-2 sm:gap-3 w-full md:flex-1 border rounded-xl px-3 py-2 sm:py-3">
              <FiSearch className="text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search by name, email, or course..."
                className="w-full outline-none text-sm"
              />
            </div>
            <div className="flex gap-2 sm:gap-4 w-full md:w-auto">
              <button
                className={`flex items-center gap-2 px-3 py-2 sm:px-4 font-inter font-semibold font-weight-500 border rounded-lg text-sm w-full md:w-auto ${
                  showFilters
                    ? "bg-purple-600 text-white border-purple-600"
                    : "bg-[#F5F3FF] border border-purple-200 text-gray-700 hover:bg-purple-100"
                }`}
                onClick={() => setShowFilters(!showFilters)}
              >
                <FiFilter /> Filters
              </button>
              <button className="flex items-center gap-2 px-3 py-2 sm:px-4 font-[inter,sans-serif] font-semibold font-weight-500 bg-[#F5F3FF] border rounded-lg text-sm w-full md:w-auto">
                <FiDownload /> Export
              </button>
            </div>
          </div>
          {showFilters && (
            <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    Status
                  </h4>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm">
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    Course
                  </h4>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm">
                    <option>All Courses</option>
                    <option>Computer Science</option>
                    <option>Data Science</option>
                    <option>Software Engineering</option>
                    <option>Information Technology</option>
                    <option>Cybersecurity</option>
                  </select>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    Date Range
                  </h4>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm">
                    <option>Today</option>
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                  </select>
                </div>
              </div>
            </div>
          )}
          <div className="px-2 sm:p-1 text-sm sm:text-base text-gray-600 font-[inter,sans-serif] font-weight-500">
            Showing{" "}
            <span className="font-semibold font-[inter,sans-serif]">8</span> of{" "}
            <span className="font-semibold font-[inter,sans-serif]">8</span>{" "}
            students
          </div>

          {/* TABLE */}
          <div className="bg-white border rounded-2xl overflow-hidden">
            {/* Mobile View */}
            <div className="block md:hidden">
              <div className="divide-y divide-gray-200">
                {students.map((s, i) => (
                  <div key={i} className="p-4 space-y-3">
                    {/* Student Info */}
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white flex items-center justify-center flex-shrink-0">
                        {s.initials}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-medium text-sm truncate">
                          {s.name}
                        </h4>
                        <p className="text-xs text-gray-400 truncate">
                          {s.email}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {s.course} • {s.year}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs flex-shrink-0 ${
                          s.status === "Active"
                            ? "bg-green-100 text-green-600"
                            : "bg-gray-200 text-gray-500"
                        }`}
                      >
                        {s.status}
                      </span>
                    </div>
                    {/* Stats Row */}
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-xs font-[inter,sans-serif]  text-gray-500">
                          Registered
                        </p>
                        <p className="text-sm font-medium">{s.registered}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Exams</p>
                        <p className="text-sm font-medium">{s.exams}</p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">Avg Score</p>
                        <p
                          className={`text-sm font-semibold ${getScoreColor(s.avg)}`}
                        >
                          {s.avg}%
                        </p>
                      </div>
                    </div>
                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
                      <FiEye
                        className="hover:text-blue-500 cursor-pointer"
                        size={16}
                        onClick={() => handleViewStudent(s)}
                      />
                      <FiEdit
                        className="hover:text-indigo-500 cursor-pointer"
                        size={16}
                      />
                      <FiTrash2
                        className="hover:text-red-500 cursor-pointer"
                        size={16}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Desktop & Tablet */}

            <div className="hidden md:block lg:hidden overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead className="text-xs text-gray-700 border-b uppercase bg-[#E5E7EB]">
                  <tr>
                    <th className="p-3">Student Name</th>
                    <th className="p-3">Course</th>
                    <th className="p-3">Registered</th>
                    <th className="p-3">Exams</th>
                    <th className="p-3">Avg Score</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, i) => (
                    <tr key={i} className="border-b hover:bg-gray-50">
                      <td className="p-3 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white flex items-center justify-center text-xs">
                          {s.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-sm truncate">
                            {s.name}
                          </p>
                          <p className="text-xs text-gray-400 truncate">
                            {s.email}
                          </p>
                        </div>
                      </td>
                      <td className="p-3">
                        <p className="text-sm">{s.course}</p>

                        <p className="text-xs text-gray-400">{s.year}</p>
                      </td>

                      <td className="p-3 text-center text-sm">
                        {s.registered}
                      </td>

                      <td className="p-3 text-center text-sm">{s.exams}</td>

                      <td
                        className={`p-3 text-center font-semibold text-sm ${getScoreColor(s.avg)}`}
                      >
                        {s.avg}%
                      </td>

                      <td className="p-3 text-center">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            s.status === "Active"
                              ? "bg-green-100 text-green-600"
                              : "bg-gray-200 text-gray-500"
                          }`}
                        >
                          {s.status}
                        </span>
                      </td>

                      <td className="p-3 flex justify-center gap-2 text-gray-400">
                        <FiEye
                          className="hover:text-blue-500 cursor-pointer"
                          size={14}
                          onClick={() => handleViewStudent(s)}
                        />

                        <FiEdit
                          className="hover:text-indigo-500 cursor-pointer"
                          size={14}
                        />

                        <FiTrash2
                          className="hover:text-red-500 cursor-pointer"
                          size={14}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Desktop */}

            <div className="hidden lg:block">
              <table className="w-full">
                <thead className="text-xs text-gray-700 border-b uppercase bg-[#E5E7EB]">
                  <tr>
                    <th className="p-4 text-left">Student Name</th>

                    <th className="p-4 text-left">Course</th>

                    <th className="p-4">Registered</th>

                    <th className="p-4">Exams</th>

                    <th className="p-4">Avg Score</th>

                    <th className="p-4">Status</th>

                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map((s, i) => (
                    <tr key={i} className="border-b hover:bg-gray-50">
                      <td className="p-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white flex items-center justify-center">
                          {s.initials}
                        </div>

                        <div>
                          <p className="font-medium">{s.name}</p>

                          <p className="text-xs text-gray-400">{s.email}</p>
                        </div>
                      </td>

                      <td className="p-4">
                        <p>{s.course}</p>

                        <p className="text-xs text-gray-400">{s.year}</p>
                      </td>

                      <td className="p-4 text-center">{s.registered}</td>

                      <td className="p-4 text-center">{s.exams}</td>

                      <td
                        className={`p-4 text-center font-semibold ${getScoreColor(s.avg)}`}
                      >
                        {s.avg}%
                      </td>

                      <td className="p-4 text-center">
                        <span
                          className={`px-3 py-1 rounded-full text-xs ${
                            s.status === "Active"
                              ? "bg-green-100 text-green-600"
                              : "bg-gray-200 text-gray-500"
                          }`}
                        >
                          {s.status}
                        </span>
                      </td>

                      <td className="p-4 flex justify-center gap-4 text-gray-400">
                        <FiEye
                          className="hover:text-blue-500 cursor-pointer"
                          onClick={() => handleViewStudent(s)}
                        />

                        <FiEdit className="hover:text-indigo-500 cursor-pointer" />

                        <FiTrash2 className="hover:text-red-500 cursor-pointer" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Page;
