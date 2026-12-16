"use client";

import React from "react";
import CourseCard from "./CourseCard";

const CourseList = ({ courses = [], showFees = true }) => {
  return (
    <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {courses.map((course, index) => (
        <CourseCard
          key={course._id || course.slug || index}
          course={course}
          showFees={showFees}
          priority={index < 4}
        />
      ))}
    </div>
  );
};

export default CourseList;
