import React, { useState, useEffect } from "react";

interface CourseType {
  id: number;
  name: string;
}

interface CodingCourseSettingsProps {
  supportedLanguages: string[];
  onLanguageToggle: (language: string) => void;
}

const CodingCourseSettings: React.FC<CodingCourseSettingsProps> = ({
  supportedLanguages,
  onLanguageToggle,
}) => {
  const [courseTypes, setCourseTypes] = useState<CourseType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourseTypes = async () => {
      try {
        const adminToken = localStorage.getItem('adminToken');
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
        };

        if (adminToken) {
          headers['Authorization'] = `Bearer ${adminToken}`;
        }

        const response = await fetch('http://192.168.0.161:9000/admin/catalog/course-types', {
          method: 'GET',
          headers
        });

        if (response.ok) {
          const data = await response.json();
          setCourseTypes(data);
        } else {
          console.error('Failed to fetch course types:', response.status);
          // Fallback to default languages if API fails
          setCourseTypes([
            { id: 1, name: "Python" },
            { id: 2, name: "Java" },
            { id: 3, name: "C++" },
            { id: 4, name: "JavaScript" }
          ]);
        }
      } catch (error) {
        console.error('Error fetching course types:', error);
        // Fallback to default languages if API fails
        setCourseTypes([
          { id: 1, name: "Python" },
          { id: 2, name: "Java" },
          { id: 3, name: "C++" },
          { id: 4, name: "JavaScript" }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCourseTypes();
  }, []);

  const languages = courseTypes.map(course => course.name);

  return (
    <div className="rounded-[16px] border border-[#e1e3ea] bg-white p-4 sm:p-5">
      <h2 className="text-[22px] font-semibold text-[#1f2937] mb-6">
        Supported Course Types
      </h2>

      {loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="text-[16px] text-[#6b7280">Loading course types...</div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-10">
          {languages.map((course, index) => (
            <label
              key={index}
              className="flex items-center gap-3 text-[#374151] cursor-pointer"
            >
              <input
                type="checkbox"
                className="w-5 h-5 rounded-md border-[#d1d5db] accent-blue-600"
                checked={supportedLanguages.includes(course)}
                onChange={() => onLanguageToggle(course)}
              />
              <span className="text-[14px] font-medium">{course}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default CodingCourseSettings;
