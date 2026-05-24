import React, { useState, useEffect } from "react";
import { ArrowLeft, Plus, Trash2, Upload } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import InputField from "../Shared/InputField";
import TextAreaField from "../Shared/TextAreaField";
import SelectField from "../Shared/SelectField";

const CodingQuestionsSection: React.FC = () => {
  const [questions, setQuestions] = useState([
    {
      id: 1,
      problem: "",
      input: "",
      output: "",
      constraints: "",
      sampleInput: "",
      sampleOutput: "",
      marks: 10,
    },
  ]);

  const addQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        problem: "",
        input: "",
        output: "",
        constraints: "",
        sampleInput: "",
        sampleOutput: "",
        marks: 10,
      },
    ]);
  };

  const removeQuestion = (id: number) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const handleChange = (id: number, field: string, value: string | number) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, [field]: value } : q)),
    );
  };

  return (
    <div className="space-y-5">
      {/* Coding Questions */}
      <div className="rounded-[16px] border border-[#e1e3ea] bg-white p-4 sm:p-5">
        {/* Header */}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-[22px] font-semibold text-[#1f2937]">
            Coding Questions
          </h2>

          <div className="flex gap-3">
            <button
              className="flex h-[46px] items-center gap-2 rounded-[12px] px-5 text-[14px] font-medium text-white shadow-lg"
              style={{
                background: "white",
                color: "#1f2937",
                border: "1px solid #e1e3ea",
              }}
            >
              <Upload className="w-4 h-4" />
              Bulk Upload
            </button>

            <button
              onClick={addQuestion}
              className="flex h-[46px] items-center gap-2 rounded-[12px] px-5 text-[14px] font-medium text-white shadow-lg"
              style={{
                background: "linear-gradient(90deg, #4F39F6 0%, #9810FA 100%)",
              }}
            >
              <Plus className="w-4 h-4" />
              Add Coding Question
            </button>
          </div>
        </div>

        {/* Questions */}
        {questions.map((q, index) => (
          <div
            key={q.id}
            className="rounded-[14px] border border-[#dde1ea] bg-white p-4 mb-5"
          >
            {/* Top row */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#eef0ff] px-3 py-1 text-[13px] font-semibold text-[#5865f2]">
                  Question {index + 1}
                </span>
                <span className="rounded-full bg-[#f2f4f8] px-3 py-1 text-[13px] text-[#374151]">
                  Coding
                </span>
                <span className="text-[13px] text-[#6b7280]">
                  {q.marks} marks
                </span>
              </div>

              <Trash2
                className="w-5 h-5 text-red-500 cursor-pointer"
                onClick={() => removeQuestion(q.id)}
              />
            </div>

            {/* Problem */}
            <div className="mb-4">
              <TextAreaField
                label="Problem Statement"
                value={q.problem}
                onChange={(value) => handleChange(q.id, "problem", value)}
                placeholder="Describe the coding problem..."
                rows={3}
              />
            </div>

            {/* Input & Output */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
              <TextAreaField
                label="Input Format"
                value={q.input}
                onChange={(value) => handleChange(q.id, "input", value)}
                placeholder="Describe input format..."
                rows={2}
              />
              <TextAreaField
                label="Output Format"
                value={q.output}
                onChange={(value) => handleChange(q.id, "output", value)}
                placeholder="Describe output format..."
                rows={2}
              />
            </div>

            {/* Constraints */}
            <div className="mb-4">
              <InputField
                label="Constraints"
                value={q.constraints}
                onChange={(value) => handleChange(q.id, "constraints", value)}
                placeholder="e.g., 1 <= N <= 10^5"
              />
            </div>

            {/* Sample Input & Output */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
              <TextAreaField
                label="Sample Input"
                value={q.sampleInput}
                onChange={(value) => handleChange(q.id, "sampleInput", value)}
                placeholder="Sample input..."
                rows={2}
              />
              <TextAreaField
                label="Sample Output"
                value={q.sampleOutput}
                onChange={(value) => handleChange(q.id, "sampleOutput", value)}
                placeholder="Sample output..."
                rows={2}
              />
            </div>

            {/* Marks */}
            <div className="max-w-[160px]">
              <InputField
                label="Marks"
                value={q.marks.toString()}
                onChange={(value) =>
                  handleChange(q.id, "marks", Number(value || 0))
                }
                type="number"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Supported Course Types */}
      <div className="rounded-[16px] border border-[#e1e3ea] bg-white p-4 sm:p-5">
        <h2 className="text-[22px] font-semibold text-[#1f2937] mb-6">
          Supported Course Types
        </h2>

        <div className="flex flex-wrap gap-10">
          {["Python", "Java", "C++", "JavaScript"].map((course) => (
            <label
              key={course}
              className="flex items-center gap-3 text-[#374151] cursor-pointer"
            >
              <input
                type="checkbox"
                className="w-5 h-5 rounded-md border-[#d1d5db] accent-blue-600"
              />
              <span className="text-[14px] font-medium">{course}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

interface EditCodingProps {
  examData?: any;
  onSave?: (data: any) => void;
}

const EditCoding: React.FC<EditCodingProps> = ({
  examData: propExamData,
  onSave,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get exam data from either props or navigation state
  const examData = propExamData || location.state?.examData;

  const [formData, setFormData] = useState({
    examName: examData?.title || examData?.examName || "",
    course: examData?.course || "Technical",
    description: examData?.description || "",
    duration: parseInt(examData?.duration) || 120,
    totalMarks: examData?.totalMarks || 100,
    passingScore: examData?.passingScore || 60,
    examType: examData?.type || examData?.examType || "Coding Only",
  });

  // Update form when examData changes
  useEffect(() => {
    if (examData) {
      setFormData({
        examName: examData?.title || examData?.examName || "",
        course: examData?.course || "Technical",
        description: examData?.description || "",
        duration: parseInt(examData?.duration) || 120,
        totalMarks: examData?.totalMarks || 100,
        passingScore: examData?.passingScore || 60,
        examType: examData?.type || examData?.examType || "Coding Only",
      });
    }
  }, [examData]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    if (onSave) {
      onSave(formData);
    }
    navigate("/exams/coding");
  };

  const handleBack = () => {
    navigate("/exams");
  };

  return (
    <div className="min-h-screen bg-[#f3f2fb] px-2 py-3 sm:px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] lg:max-w-[1440px]">
        {/* Back */}
        <button
          onClick={handleBack}
          className="mb-3 flex items-center gap-2 text-[14px] text-[#5b5cf0]"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Exams
        </button>

        {/* Header */}
        <h1 className="text-[28px] font-bold text-[#1f2937]">
          Edit Coding Exam Details
        </h1>
        <p className="mb-4 text-[14px] text-[#6b7280]">
          Update exam information and settings
        </p>

        <div className="space-y-5">
          {/* Card */}
          <div className="rounded-[16px] border border-[#e1e3ea] bg-white p-4 sm:p-5">
            <h2 className="mb-4 text-[22px] font-semibold text-[#1f2937]">
              Basic Exam Details
            </h2>

            <div className="space-y-4">
              <InputField
                label="Exam Name"
                value={formData.examName}
                onChange={(value) =>
                  setFormData((prev) => ({ ...prev, examName: value }))
                }
                placeholder="e.g., Data Structures Final Exam"
              />

              <SelectField
                label="Select Course"
                value={formData.course}
                onChange={(value) =>
                  setFormData((prev) => ({ ...prev, course: value }))
                }
                options={["Technical", "Non-Technical"]}
              />

              <TextAreaField
                label="Exam Description"
                value={formData.description}
                onChange={(value) =>
                  setFormData((prev) => ({ ...prev, description: value }))
                }
                placeholder="Describe the exam objectives and content..."
                rows={4}
              />

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <InputField
                  label="Duration (minutes)"
                  value={formData.duration.toString()}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      duration: parseInt(value) || 120,
                    }))
                  }
                  type="number"
                />
                <InputField
                  label="Total Marks"
                  value={formData.totalMarks.toString()}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      totalMarks: parseInt(value) || 100,
                    }))
                  }
                  type="number"
                />
                <InputField
                  label="Passing Score (%)"
                  value={formData.passingScore.toString()}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      passingScore: parseInt(value) || 60,
                    }))
                  }
                  type="number"
                />
                <SelectField
                  label="Exam Type"
                  value={formData.examType}
                  onChange={(value) =>
                    setFormData((prev) => ({ ...prev, examType: value }))
                  }
                  options={["Coding Only"]}
                />
              </div>
            </div>
          </div>

          {/* Coding Questions Section */}
          <CodingQuestionsSection />

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-y-3 sm:gap-x-3 pb-6 sm:text-left text-center">
            <button
              onClick={handleBack}
              className="flex items-center justify-center sm:justify-start rounded-[8px] border border-[#d7dce5] bg-white px-5 py-3 text-[#111827]"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="inline-flex items-center justify-center sm:justify-start gap-4 rounded-[8px] px-5 py-3 text-white shadow-lg"
              style={{
                background: "linear-gradient(90deg, #4F39F6 0%, #9810FA 100%)",
              }}
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditCoding;
