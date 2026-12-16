import React from "react";
import Link from "next/link";
import Image from "next/image";
import { shouldOptimizeImage } from "../utils/imageHelpers";


const CourseCard = ({ course, onClick, showFees = true }) => {
  const displayFees = course.fees || course.audfees || course.inrfees;
  const courseHref = course.slug
    ? `/${course.slug}`
    : course.pathname || `/${(course.name || "").toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div
      className="w-full h-full border border-[#00D9B7] flex flex-col justify-between transition-shadow duration-200 hover:shadow-md">
      <div className="p-4 flex flex-col h-full justify-between">
        <div>
          {course.brochure ? (
            <Image
              src={course.brochure}
              alt={course.name}
              width={1555}
              height={1011}
              sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
              unoptimized={!shouldOptimizeImage(course.brochure)}
              className="mb-4 rounded-md bg-white w-full h-auto object-cover" />
          ) : (
            <div
              role="img"
              aria-label={course.name}
              className="mb-4 rounded-md w-full aspect-[7/5] flex items-center justify-center p-4 text-center font-semibold text-gray-600"
              style={{ background: "rgba(153, 246, 228, 0.3)" }}>
              {course.name}
            </div>
          )}
          <div className="text-left min-h-[3.5rem] flex items-center">
            <h3 className="font-semibold text-lg mt-1 line-clamp-2">{course.name}</h3>
          </div>
          <div className="flex justify-start gap-x-4 mt-2">
            <p className="text-gray-600 p-2 rounded text-sm" style={{ background: 'rgba(153, 246, 228, 0.3)' }}>{course.location}</p>
            {showFees && displayFees && (
              <p className="text-gray-600 p-2 rounded text-sm flex gap-x-2 items-center" style={{ background: 'rgba(153, 246, 228, 0.3)' }}>
                <svg width="35" height="24" viewBox="0 0 35 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4">
                  <path d="M34.5 15.3279H34.4986V15.8279V20.8993C34.4986 22.3195 33.3161 23.5 31.876 23.5H3.12538C1.68471 23.5 0.5 22.319 0.5 20.8993V3.10071C0.5 1.68104 1.68471 0.500003 3.12537 0.5C3.12538 0.5 3.12538 0.5 3.12538 0.5L31.8773 0.500271C33.3163 0.500271 34.5 1.68088 34.5 3.10098V8.12235V8.17931V15.3279ZM7.54117 2.25953L7.64815 1.67022H7.04921H3.12538C2.3143 1.67022 1.68738 2.28651 1.68738 3.10081V6.99228V7.5903L2.27595 7.48437C4.95166 7.0028 7.05768 4.92282 7.54117 2.25953ZM9.25175 1.67022H8.81439L8.7562 2.10369C8.29827 5.51434 5.56423 8.23377 2.12134 8.69257L1.68738 8.7504V9.18819V14.8117V15.2494L2.12128 15.3073C5.56012 15.766 8.29591 18.4868 8.75625 21.8938L8.81476 22.3269H9.25175H25.7398H26.1767L26.2353 21.8939C26.6969 18.483 29.4338 15.7636 32.8765 15.3073L33.3108 15.2498V14.8117V9.1868V8.74851L32.8763 8.69111C29.4308 8.23595 26.6917 5.51649 26.234 2.10375L26.1758 1.67022H25.7384H9.25175ZM27.9508 1.67022H27.3522L27.4587 2.25925C27.9409 4.92387 30.0468 7.00728 32.7246 7.48577L33.3125 7.59082V6.99356V3.10071C33.3125 2.28833 32.6904 1.67022 31.8774 1.67022H27.9508ZM33.3126 20.8994V17.2148L34.3059 16.2293L32.7257 16.513C30.0504 16.9932 27.948 19.0766 27.4617 21.7373L27.3539 22.3272H27.9536H31.8774C32.6885 22.3272 33.3126 21.7137 33.3126 20.8994ZM2.27661 16.5159L1.68772 16.4095L1.68773 17.0079L1.68784 20.8994C1.68784 21.7156 2.31659 22.3272 3.12573 22.3272H7.04816H7.64825L7.53995 21.7369C7.05219 19.0788 4.94956 16.9987 2.27661 16.5159ZM12.4247 12.0001C12.4247 9.24031 14.7045 6.97281 17.496 6.97281C20.2882 6.97281 22.5753 9.24125 22.5753 12.0001C22.5753 14.759 20.2884 17.0274 17.496 17.0274C14.7045 17.0274 12.4247 14.7599 12.4247 12.0001ZM21.3879 12.0001C21.3879 9.85227 19.648 8.14303 17.496 8.14303C15.3418 8.14303 13.6149 9.85437 13.6149 12.0001C13.6149 14.1464 15.3423 15.8545 17.496 15.8545C19.6475 15.8545 21.3879 14.1485 21.3879 12.0001Z" fill="black" stroke="black" />
                </svg>
                {displayFees}
              </p>
            )}
          </div>
        </div>
        <Link href={courseHref} className="mt-4 block w-full">
          <button
            className="px-4 py-2 w-full bg-[#00D9B7] font-semibold text-[#030A21] text-sm sm:text-base rounded-md hover:bg-[#00c4a5] transition-colors cursor-pointer"
          >
            Preview
          </button>
        </Link>
      </div>
    </div>
  );
};

export default CourseCard;
