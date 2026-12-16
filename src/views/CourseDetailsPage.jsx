"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { formatS3Url } from "../utils/s3Helpers";
import { shouldOptimizeImage } from "../utils/imageHelpers";
import {
    ArrowRight,
    ChevronRight,
    Clock,
    Download,
    GraduationCap,
    IndianRupee,
    MapPin,
    Users,
    Wallet,
} from "lucide-react";

function CourseDetailsPage({
    initialShowFees = true,
    initialCourse = null,
    hasServerData = false,
    isUnavailable = false,
}) {
    const pathName = usePathname();
    const [dbCourse, setDbCourse] = useState(initialCourse);
    const [unavailable, setUnavailable] = useState(isUnavailable);
    const [loading, setLoading] = useState(!hasServerData);
    const [fetchFailed, setFetchFailed] = useState(false);
    const [showFees, setShowFees] = useState(initialShowFees);

    const coursesObject = [ 
        {
            "name": "OPRA Exam Preparation Course",
            "category": "Australia",
            "description": "Pass the Overseas Pharmacist Readiness Assessment (OPRA) exam on your first attempt with the best online OPRA coaching. Our OPRA preparation course includes online classes, extensive study resources, and AI-driven mock tests, making it the ideal OPRA Exam Preparation Course for international pharmacists seeking to move to and practise in Australia. Enrol in our trusted course today and confidently pass the Overseas Pharmacist Readiness Assessment (OPRA) exam with ease.",
            "brochure": "/CourseImage/OPRA EXAM Preparation Course.svg",
            "brochureLink": "https://drive.google.com/file/d/1ow4QJwEtS4gYfahsSkL4Uldf6b0wcEbJ/view?usp=drive_link",
            "duration": "4 Months",
            "audfees": "2400 AUD",
            "inrfees": "1,34,095 INR",
            "students": "1500+",
            "location": "Australia",
            "courseImage": "https://assets.academically.com/course/BGqIOppn2my3OG7VuqtmfGWKPh01c5oXK2FuCgmE.jpg",
            "link": "https://youtu.be/N3gZs_jLqrk",
            "pathname": "/opra-exam-preparation-course"
        },
        {
            "name": "GPAT Exam Preparation Course",
            "category": "Pharmacist",
            "description": "Pass the Graduate Pharmacy Aptitude Test (GPAT) on your first attempt with our comprehensive GPAT Preparation Course! Designed for BPharm graduates aiming to pursue an MPharm program, this course offers everything you need to succeed: complete study materials, interactive online classes, previous year question banks, AI-driven mock tests, and more. With our GPAT Preparation Course, you'll be fully prepared to excel in the GPAT and secure admission to the top MPharmacy colleges in India. Enrol today to achieve your academic and career goals!",
            "brochure": "/CourseImage/GPAT EXAM.svg",
            "audfees": "275 AUD",
            "inrfees": "14,999 INR",
            "brochureLink": "https://drive.google.com/file/d/106Qfy88o6slPT4HAbD939fjAymtSayvn/view?usp=drive_link",
            "duration": "4 Months",
            "students": "2000+",
            "location": "India",
            "courseImage": "https://assets.academically.com/course/znGUIriWGLvKqjy9Q3XqLbo9xSGZPelBPJ17qwdZ.jpg",
            "link": "https://youtu.be/4e3jHkSHUgo",
            "pathname": "/gpat-exam-preparation-course"
        },
        {
            "name": "OPRA Exam Crash Course",
            "category": "Pharmacist",
            "description": "The OPRA preparation crash course by Academically is a cost-effective way to clear the Knowledge Assessment of Pharmaceutical Sciences (OPRA) Exam. This course offers you all the resources you need without having to go anywhere.",
            "brochure": "/CourseImage/OPRA EXAM CRASH COURSE.svg",
            "brochureLink": "https://drive.google.com/file/d/1ow4QJwEtS4gYfahsSkL4Uldf6b0wcEbJ/view?usp=drive_link",
            "duration": "4 Months",
            "audfees": "2000 AUD",
            "inrfees": "1,10,000 INR",
            "students": "800+",
            "location": "Australia",
            "courseImage": "https://assets.academically.com/course/m9OxRX1uyBiNmDXBsDZ4QxExXFnbpwfxy2jXEAC8.jpg",
            "link": "https://youtu.be/N3gZs_jLqrk",
            "pathname": "/opra-exam-crash-course"
        },
        {
            "name": "NIPER JEE Exam Preparation Course",
            "category": "Pharmacist",
            "description": "Enrolling in Academically's NIPER JEE Preparation Course can help you pass the National Institutes of Pharmaceutical Education and Research Joint Entrance Exam (NIPER JEE) on the first attempt. Study materials, recorded and live lectures, AI-powered practice exams, and individualized coaching are all available in this extensive course. You will be well-prepared for the test with our NIPER JEE Preparation Course, increasing your chances of getting accepted into this highly prestigious institution.",
            "brochure": "/CourseImage/NIPER JEE EXAM Preparation Course.svg",
            "audfees": "275 AUD",
            "inrfees": "14,999 INR",
            "brochureLink": "https://drive.google.com/file/d/106Qfy88o6slPT4HAbD939fjAymtSayvn/view?usp=drive_link",
            "duration": "4 Months",
            "students": "1200+",
            "location": "India",
            "courseImage": "https://assets.academically.com/course/bDMKepLpAmoRMxuo80So3VfZo6Evo0z8b8Y2pLfi.jpg",
            "link": "https://youtu.be/RrmAJdaIWrA",
            "pathname": "/niper-jee-exam-preparation-course"
        },
        {
            "name": "New Zealand OPRA Exam Coaching and Preparation Course",
            "category": "Pharmacist",
            "description": "Best NZ OPRA Exam Coaching around the globe. Crack the OPRA Exam on your first attempt through our specialised online classes, tailored study materials, and AI-based OPRA mock tests for pharmacists aspiring to make a career in New Zealand (NZ).",
            "brochure": "/CourseImage/New Zealand OPRA EXAM COURSE.svg",
            "audfees": "2400 AUD",
            "inrfees": "1,34,095 INR",
            "brochureLink": "https://drive.google.com/file/d/1ow4QJwEtS4gYfahsSkL4Uldf6b0wcEbJ/view?usp=drive_link",
            "duration": "4 Months",
            "students": "1000+",
            "location": "New Zealand",
            "courseImage": "https://assets.academically.com/course/cnO0YNVGd0uU9X7K2ujYelMGUyIK4VUseKmi64z5.jpg",
            "link": "https://youtu.be/4bhDplI-XSY",
            "pathname": "/new-zealand-opra-exam-coaching-and-preparation-course"
        },
        {
            "name": "PSI Pharmacy Equivalence Exam (TCQR)",
            "category": "Pharmacist",
            "description": "Clear the Pharmaceutical Society of Ireland Equivalence Examination on your first attempt with our online course designed for professional pharmacists trying to migrate to Ireland.",
            "brochure": "/CourseImage/PSI Pharmacy Equivalence EXAM.svg",
            "audfees": "2400 AUD",
            "inrfees": "1,34,660 INR",
            "brochureLink": "https://drive.google.com/file/d/1svnbByUb_lFx9HKnAvAy0LWvoMxOLSXr/view?usp=drive_link",
            "duration": "4 Months",
            "students": "900+",
            "location": "Ireland",
            "courseImage": "https://assets.academically.com/course/MfoqqJ3CMVO7gmN5MUjaYxtGTB3UII89r7XxbWpn.jpg",
            "link": "https://youtu.be/btnftDz7mfU",
            "pathname": "/psi-pharmacy-equivalence-exam-tcqr"
        },
        {
            "name": "SPLE Preparation Course",
            "category": "Pharmacist",
            "description": "Clear the Saudi Pharmacist Licensure Examination on your first attempt with our online course designed for professional pharmacists trying to migrate to Saudi Arabia.",
            "brochure": "/CourseImage/SPLE EXAM.svg",
            "audfees": "637 AUD",
            "inrfees": "35,000 INR",
            "brochureLink": "https://drive.google.com/file/d/1BV3mlG4tNjnAkArcdpZvRPZLT3rbHHKG/view?usp=drive_link",
            "duration": "6 Months",
            "students": "1100+",
            "location": "Saudi Arabia",
            "courseImage": "https://assets.academically.com/course/YykiyUJwc4EK6LzpIwA8VFqnNDZRmyzHGaO8UKNV.jpg",
            "link": "https://youtu.be/As36LK4QRD8",
            "pathname": "/sple-preparation-course"
        },
        {
            "name": "Oman Prometric Exam Preparation Course for Pharmacists",
            "category": "Pharmacist",
            "description": "Pass the Oman Prometric Exam for pharmacists on your first attempt with the Best Oman Pharmacist Exam Coaching—comprehensive online classes, study materials, and AI-based mock tests. Our Oman Pharmacy Preparation course is designed for experienced pharmacists who want to migrate to and practice pharmacy in Oman. Clear the Omani Examination for Pharmacists with confidence and ease. Join our proven program today!",
            "brochure": "/CourseImage/OMAN Prometric Exam.svg",
            "audfees": "637 AUD",
            "inrfees": "35,000 INR",
            "brochureLink": "https://drive.google.com/file/d/1BV3mlG4tNjnAkArcdpZvRPZLT3rbHHKG/view?usp=drive_link",
            "duration": "6 Months",
            "students": "700+",
            "location": "Oman",
            "courseImage": "https://assets.academically.com/course/AFOWNHSXuVtInHEkOx6Oe5uOsTw2O2eJ5EGuitKl.jpg",
            "link": "https://youtu.be/HJDO7abS9mg",
            "pathname": "/oman-prometric-exam-preparation-course-for-pharmacists"
        },
        {
            "name": "DHA Exam Preparation Course for Pharmacists",
            "category": "Pharmacist",
            "description": "Get the best coaching for the Dubai Health Authority (DHA) Exam to become a licensed pharmacist in Dubai. For pharmacists who want to make their career in Dubai, our specialised online classes, tailored study materials, and AI-based mock tests are designed to help you crack the DHA Exam on your first attempt.",
            "brochure": "/CourseImage/DHA EXAM Preparation Course for Pharmacists.svg",
            "audfees": "637 AUD",
            "inrfees": "35,000 INR",
            "brochureLink": "https://drive.google.com/file/d/1BV3mlG4tNjnAkArcdpZvRPZLT3rbHHKG/view?usp=drive_link",
            "duration": "6 Months",
            "students": "1300+",
            "location": "Dubai",
            "courseImage": "https://assets.academically.com/course/drff20EUtbGOhOoPnkuTd3GHUTeNlvjarWmVFwWa.jpg",
            "link": "https://youtu.be/7aEgg4qJAzc",
            "pathname": "/dha-exam-preparation-course-for-pharmacists"
        },
        {
            "name": "Australian Pharmacy Intern Written & Oral Exam Preparation Course",
            "category": "Pharmacist",
            "description": "Clear the pharmacist Intern Oral Exam on your first attempt through our specialised online course tailored for pharmacists aspiring to make a career in Australia.",
            "brochure": "/CourseImage/Australian Pharmacy Intern.svg",
            "audfees": "2400 AUD",
            "inrfees": "1,30,000 INR",
            "duration": "4 Months",
            "brochureLink": "",
            "students": "1200+",
            "location": "Australia",
            "courseImage": "https://assets.academically.com/course/drff20EUtbGOhOoPnkuTd3GHUTeNlvjarWmVFwWa.jpg",
            "link": "",
            "pathname": "/australian-pharmacy-intern-written-oral-exam-preparation-course"
        },
        {
            "name": "PEBC Exam Preparation Course",
            "category": "Pharmacist",
            "description": "Clear the Pharmacy Examining Board of Canada (PEBC) Exam on your first attempt through our specialised online course tailored for pharmacists aspiring to make a career in Canada.",
            "brochure": "/CourseImage/PEBC EXAM.svg",
            "audfees": "2000 AUD",
            "inrfees": "1,12,500 INR",
            "duration": "6 Months",
            "brochureLink": "",
            "students": "1400+",
            "location": "Canada",
            "courseImage": "https://assets.academically.com/course/uGf0baDvk8uaj1L2oLdZUtYQP2p1ICB2eTrR7lYv.jpg",
            "link": "https://assets.academically.com/course/pebc-exam-preparation-course/1711966574.mp4",
            "pathname": "/pebc-exam-preparation-course"
        },
        {
            "name": "MOH Exam Preparation Course",
            "category": "Pharmacist",
            "description": "Pass the Ministry of Health (MOH) Exam on your first try with our comprehensive courses for Doctors, Dentists, Nurses, Pharmacists, and Lab Technicians. Make your dream career in the United Arab Emirates (UAE) with us.",
            "brochure": "/CourseImage/MOH EXAM.svg",
            "audfees": "637 AUD",
            "inrfees": "35,000 INR",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1BV3mlG4tNjnAkArcdpZvRPZLT3rbHHKG/view?usp=drive_link",
            "students": "900+",
            "location": "UAE",
            "courseImage": "https://assets.academically.com/course/2Df2QwQCYShiDZhjlhabz6UWlClET58m9RZpqNXg.jpg",
            "link": "https://youtu.be/V0JOB_gw_pA",
            "pathname": "/moh-exam-preparation-course"
        },
        {
            "name": "Qatar Prometric Exam Preparation Course for Pharmacists",
            "category": "Pharmacist",
            "description": "Pass the Qatar Prometric Exam for pharmacists on your first attempt with the best Qatar Pharmacist Exam Coaching. You will get comprehensive online classes, study materials, and AI-based mock tests in this. Our Qatar Prometric Exam Preparation course is designed for experienced pharmacists looking to migrate and practice pharmacy in Qatar, where the pharmacist's salary in Qatar is tax-free and has many additional benefits. Clear the Qatar Examination for Pharmacists with confidence and ease. Join our proven program today!",
            "brochure": "/CourseImage/Qatar Prometric Exam.svg",
            "inrfees": "35,000 INR",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1BV3mlG4tNjnAkArcdpZvRPZLT3rbHHKG/view?usp=drive_link",
            "students": "1100+",
            "location": "Qatar",
            "courseImage": "https://assets.academically.com/course/r4Eb70XRkw5gyqqaqIP7AWMO7ZXhN755l9q5hVVg.jpg",
            "link": "",
            "pathname": "/qatar-prometric-exam-preparation-course-for-pharmacists"
        },
        {
            "name": "Kuwait MOH Pharmacy Exam Coaching & Preparation Course",
            "category": "Pharmacist",
            "description": "Pass the Kuwait MOH Exam for pharmacists on your first attempt with the best MOH Pharmacist Exam Coaching for Kuwait. In this course, you will get comprehensive online classes, study materials, and AI-based mock tests. Our Kuwait MOH Exam Preparation course is designed for experienced pharmacists who want to migrate to and practise pharmacy in Kuwait. Clear the Kuwait MOH Exam for Pharmacists with confidence and ease. Enrol today and start your journey to a pharmacy career in Kuwait!",
            "brochure": "/CourseImage/Kuwait EXAM Preparation Course.svg",
            "inrfees": "1000 KWD",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1BV3mlG4tNjnAkArcdpZvRPZLT3rbHHKG/view?usp=drive_link",
            "students": "1100+",
            "location": "Kuwait",
            "courseImage": "https://assets.academically.com/course/5Kh5xBsKwd9dfM965hje1SDL6sDykJrc928kWQlC.jpg",
            "link": "",
            "pathname": "/kuwait-moh-pharmacy-exam-coaching-preparation-course"
        },
        {
            "name": "Bahrain Pharmacy Licensure Examination (BPLE) Preparation Course",
            "category": "Pharmacist",
            "description": "Clear the Bahrain Pharmacy Licensure Examination (BPLE) exam on your first attempt with the best online BPLE coaching. Our BPLE preparation course includes online classes, extensive study resources, and AI-driven mock tests, making it the ideal BPLE Preparation Course for international pharmacists seeking to move to and practise in Bahrain. Enrol in our trusted course today and easily pass the Bahrain Pharmacy Licensure Examination (BPLE) exam for pharmacists.",
            "brochure": "/CourseImage/bple.svg",
            "inrfees": "35,000 INR",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1BV3mlG4tNjnAkArcdpZvRPZLT3rbHHKG/view?usp=drive_link",
            "students": "1000+",
            "location": "Bahrain",
            "courseImage": "https://assets.academically.com/course/BdxK898fP2ymxKOLL2hSW3BLVBoKB5QR6GeGlkMg.jpg",
            "link": "",
            "pathname": "/bahrain-pharmacy-licensure-examination-bple-preparation-course"
        },
        {
            "name": "NCLEX Exam Preparation Course",
            "category": "Nursing",
            "description": "Clear the National Council Licensure Examination for Registered Nurses (NCLEX-RN) on your first attempt with our online course designed for professional nurses trying to migrate to Australia, the USA, Canada, Ireland, the Netherlands or any other country.",
            "brochure": "/CourseImage/NCLEX.svg",
            "audfees": "1000 AUD",
            "inrfees": "55,000 INR",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1Of9aZ0npo37z21DpgMnmn8liNtMTXBAD/view?usp=drive_link",
            "students": "1800+",
            "location": "Australia",
            "courseImage": "https://assets.academically.com/course/eUHZuvpIssBu2lIQCgp3QMF63tLSKeUdTHqVEs8E.jpg",
            "link": "https://youtu.be/2ScjWYC885E",
            "pathname": "/nclex-exam-preparation-course"
        },
        {
            "name": "NCLEX Exam Preparation Crash Course",
            "category": "Nursing",
            "description": "An easy and cost-effective course to help you clear the NCLEX exam at your own pace, in your own time. Academically has curated this compact yet comprehensive online course to help global nursing professionals clear the National Council Licensure Examination for Registered Nurses (NCLEX-RN).",
            "brochure": "/CourseImage/NCLEXExamCrashCourse.svg",
            "audfees": "1000 AUD",
            "inrfees": "55,000 INR",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1Of9aZ0npo37z21DpgMnmn8liNtMTXBAD/view?usp=drive_link",
            "students": "1200+",
            "location": "Australia",
            "courseImage": "https://assets.academically.com/course/yaTA4NGPm0EEEn2PCHwnN18MNTpUOXjKdOnZS43p.jpg",
            "link": "https://youtu.be/2ScjWYC885E",
            "pathname": "/nclex-exam-preparation-crash-course"
        },
        {
            "name": "APC Written Assessment Preparation Course",
            "category": "Physiotherapist",
            "description": "Clear the Australian Physiotherapy Council Exam on your first attempt with our preparation course tailored to meet the needs of qualified physiotherapists planning to migrate to Australia.",
            "brochure": "/CourseImage/APC Exam Course.svg",
            "audfees": "3200 AUD",
            "inrfees": "1,75,000 INR",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1OuAl68yWmiQbD428R7yvRN3BsFmcjCRn/view?usp=drive_link",
            "students": "1300+",
            "location": "Australia",
            "courseImage": "https://assets.academically.com/course/JktyX0uJZ2uZJTJtxGlGFwDu4byvfHZBKUUvsOrL.jpg",
            "link": "https://youtu.be/PmYNLZTnieU",
            "pathname": "/apc-written-assessment-preparation-course"
        },
        {
            "name": "HCPC Registration for Physiotherapists",
            "category": "Physiotherapist",
            "description": "To become a registered physiotherapist in the United Kingdom, you must register with the Health and Care Professions Council (HCPC). The HCPC Registration Guidance Program by Academically offers a specially designed, step-by-step guide to help you through the registration process for HCPC and become a registered physiotherapist in the United Kingdom.",
            "brochure": "/CourseImage/HCPC Exam Course.svg",
            "audfees": "1500 AUD for UK + 1000 AUD for NZ ",
            "inrfees": "82,500 INR for UK + 55,000 INR for NZ ",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1gsTV2o3UNDhTXQ8ZL92pVX53eL_PMvIc/view?usp=drive_link",
            "students": "1000+",
            "location": "United Kingdom",
            "link": "",
            "courseImage": "https://assets.academically.com/course/I6iG9xSILdzU9gMVSxjayAeCKuXa4Kea3dZVsJbE.jpg",
            "pathname": "/hcpc-registration-for-physiotherapists"
        },
        {
            "name": "GULF Physiotherapist Exam Preparation Course",
            "category": "Physiotherapist",
            "description": "Clear physiotherapy licensure exams for Gulf countries like UAE, Qatar, Kuwait, Bahrain & Abu Dhabi on your first attempt with expert online coaching. Learn through live classes by Gulf-registered physiotherapists, get study materials, AI-powered mock tests, case-based practice, expert guidance & community support and everything you need to confidently pass exams. Enroll today and prepare to practice in Gulf countries with confidence.",
            "brochure": "/CourseImage/Physiotherapy.svg",
            "audfees": "637 AUD",
            "inrfees": "35,000 INR",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1PYiu2D1fMJ1z4r8UYjI0Y1AyvEFAgR9i/view",
            "students": "1200+",
            "location": "Dubai",
            "courseImage": "https://assets.academically.com/course/I6iG9xSILdzU9gMVSxjayAeCKuXa4Kea3dZVsJbE.jpg",
            "link": "",
            "pathname": "/dha-exam-preparation-course-for-physiotherapists"
        },
        {
            "name": "AMC Exam Preparation Course",
            "category": "Medical Doctor",
            "description": "Clear the Australian Medical Council (AMC) Exam on your first attempt with the top-notch and best AMC coaching online. Our program features comprehensive online classes, extensive study materials, and AI-driven mock tests, making it the perfect AMC Exam Preparation Course for international doctors aiming to migrate to and practice in Australia. Enroll in our proven program today and pass the Australian Medical Council Exam with confidence and ease.",
            "brochure": "/CourseImage/AMCexam.svg",
            "audfees": "3200 AUD",
            "inrfees": "1,75,000 INR",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1csAGYP5KHLuQ8odeOKDYptnMW-jeZcvT/view?usp=sharing",
            "students": "1800+",
            "location": "Australia",
            "courseImage": "https://assets.academically.com/course/6HH1R0honlPjXvd2eSMeIXlo42F7hE2jyFUxhJuT.jpg",
            "link": "https://youtu.be/cyKpBv_xGl0",
            "pathname": "/amc-exam-preparation-course"
        },
        {
            "name": "AMC Clinical Exam Preparation Course",
            "category": "Medical Doctor",
            "description": "Pass the Australian Medical Council (AMC) Clinical Exam on your first attempt with the best online coaching. Our course aims to prepare candidates for the AMC 2 Clinical Examination with proper clinical skills like taking patient history, performing physical exams, making accurate diagnoses, and managing cases according to Australian Medical Council guidelines. The course also focuses on practising effective communication skills and building confidence for the AMC Clinical Exam with Adaptive AI-driven AMC clinical tests and role plays with tutors. Enrol in our trusted program today and confidently tackle the Australian Medical Council Clinical Exam (AMC 2)—the best online AMC 2 coaching for Australia.",
            "brochure": "/CourseImage/AMCclinical.svg",
            "audfees": "3200 AUD",
            "inrfees": "1,75,000 INR",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1a5ZSYUWph8B7qRHsyoJh0na47PoO3B1S/view?usp=drive_link",
            "students": "1500+",
            "location": "Australia",
            "courseImage": "https://assets.academically.com/course/p7GoxJNPDkWSm0m7mEbJ6h1kxZOT5pOI9F378Uvp.jpg",
            "link": "",
            "pathname": "/amc-clinical-exam-preparation-course"
        },
        {
            "name": "NZREX Clinical Exam Preparation Course",
            "category": "Medical Doctor",
            "description": "Qualify New Zealand Registration Exam (NZREX) with Academically's NZREX clinical Exam preparation course. This course prepares doctors for the NZREX Clinical Examination by developing vital clinical skills, practising effective communication and refining diagnostic skills for the Clinical Exam. This is done with exam-specific role plays with tutors and Adaptive AI-driven NZREX clinical tests. Enrol in our trusted program today and confidently take the New Zealand Registration Exam (NZREX) with the best online NZREX Preparation Course.",
            "brochure": "/CourseImage/nzrex.svg",
            "inrfees": "1,75,000 INR",
            "audfees": "3200 AUD",
            "duration": "6 Months",
            "brochureLink": "",
            "students": "1300+",
            "location": "New Zealand",
            "courseImage": "https://assets.academically.com/course/QdMWDIuzD5KjNlJdLKFwm2OD22qgOgsyGcGdlXNq.jpg",
            "link": "https://youtu.be/ImJ4T04FKwg",
            "pathname": "/nzrex-clinical-exam-preparation-course"
        },
        {
            "name": "USMLE Exam Preparation Course",
            "category": "Medical Doctor",
            "description": "Clear the United States Medical Licensing Examination (USMLE) on your first attempt with our online course designed for professional doctors trying to migrate to the USA.",
            "brochure": "/CourseImage/USMLE.svg",
            "audfees": "1200 AUD",
            "inrfees": "66,000 INR",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1RjG0BO2Hldzq0Qzni9_WHsh1aR1u4Tn6/view?usp=drive_link",
            "students": "1900+",
            "location": "USA",
            "courseImage": "https://assets.academically.com/course/XHXAY21uDL1oeBxgMbmvK0RfdhQqHZlw2EhYnYx4.jpg",
            "link": "https://youtu.be/4fIn4F4jl2k",
            "pathname": "/usmle-exam-preparation-course"
        },
        {
            "name": "PLAB Exam Preparation Course",
            "category": "Medical Doctor",
            "description": "Ace the Professional and Linguistic Assessments Board (PLAB) test on your first attempt with our online course designed for professional doctors trying to migrate to the UK.",
            "brochure": "/CourseImage/PLAB.svg",
            "audfees": "2000 AUD",
            "inrfees": "1,10,000 INR",
            "duration": "6 Months",
            "brochureLink": "",
            "students": "1400+",
            "location": "UK",
            "courseImage": "https://assets.academically.com/course/pULmrKfQOLAW8d4lLeorWxBV9C2QMYAR1r5RMZo8.jpg",
            "link": "https://youtu.be/5yxr-9ZkHfo",
            "pathname": "/plab-exam-preparation-course"
        },
        {
            "name": "AMC Exam Preparation Crash Course",
            "category": "Medical Doctor",
            "description": "Ace the Australian Medical Council Exam (AMC) on your first attempt with our tailored preparatory course. Our AMC Exam Preparation Crash Course is designed to optimise your success in the AMC exam and set you on the path to a rewarding medical career in Australia.",
            "brochure": "/CourseImage/AMCcrash.svg",
            "audfees": "2000 AUD",
            "inrfees": "1,10,000 INR",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1a5ZSYUWph8B7qRHsyoJh0na47PoO3B1S/view?usp=drive_link",
            "students": "1200+",
            "location": "Australia",
            "courseImage": "https://assets.academically.com/course/y7QITDwO2KA6SoIdRwDjdHcPixZyQm0vxJhuXd6b.jpg",
            "link": "https://youtu.be/cyKpBv_xGl0",
            "pathname": "/amc-exam-preparation-crash-course"
        },
        {
            "name": "GRMLE Exam Preparation Course for Doctors",
            "category": "Medical Doctor",
            "description": "Get the best coaching for the Dubai Health Authority (DHA) Exam to become a licensed doctor in Dubai. Our program features comprehensive online classes, extensive study materials, and AI-driven mock tests, making it the perfect DHA Exam Preparation Course for international doctors aiming to migrate to and practice in Dubai.",
            "brochure": "/CourseImage/Doctor.svg",
            "audfees": "637 AUD",
            "inrfees": "35,000 INR",
            "duration": "6 Months",
            "brochureLink": "",
            "students": "1200+",
            "location": "ALL",
            "courseImage": "https://assets.academically.com/course/drff20EUtbGOhOoPnkuTd3GHUTeNlvjarWmVFwWa.jpg",
            "link": "",
            "pathname": "/dha-exam-preparation-course-for-doctors"
        },
        {
            "name": "ADC Exam Preparation Course",
            "category": "Dentist",
            "description": "Pass the Australian Dental Council (ADC) Exam on your first attempt with the best ADC coaching by Academically. Our comprehensive online classes, extensive study materials, and AI-based mock tests make our ADC Exam Preparation course ideal for experienced dentists wanting to migrate to and practice in Australia. Join our proven program today and clear the Australian Dental Council Exam confidently and easily.",
            "brochure": "/CourseImage/ADC.svg",
            "audfees": "3200 AUD",
            "inrfees": "1,75,000 INR",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1l8peBzG9nLpVUbi20GPgHDKi7QLGniSU/view?usp=drive_link",
            "students": "1600+",
            "location": "Australia",
            "courseImage": "https://assets.academically.com/course/2ngM4jvRs9Smdj32jISWAqAcnreAqvHCqcAghSr8.jpg",
            "link": "https://assets.academically.com/course/adc-exam-preparation-course/1719553756.mp4",
            "pathname": "/adc-exam-preparation-course"
        },
        {
            "name": "OCANZ's COE Exam Preparation Course",
            "category": "Optometrist",
            "description": "Ace the Competency in Optometry (COE) Examination on your first attempt through our specialised online course tailored for optometrists aspiring to make a career in Australia.",
            "brochure": "/CourseImage/OCANZ.svg",
            "audfees": "2000 AUD",
            "inrfees": "1,10,000 INR",
            "duration": "6 Months",
            "brochureLink": "https://drive.google.com/file/d/1yZ0YJpy-o4Cgt4m8BA8wEtIdFOU7dahy/view?usp=drive_link",
            "students": "1300+",
            "location": "Australia",
            "courseImage": "https://assets.academically.com/course/h7hHislDKvVpwiwd6CBenl4O0lIwNqdIlwZCmY1F.jpg",
            "link": "https://youtu.be/d_a16bfimtQ",
            "pathname": "/ocanzs-coe-exam-preparation-course"
        },
        {
            "name": "DOH Exam Preparation Course",
            "category": "Healthcare Professionals",
            "description": "Ace the Department of Health (DOH) Exam on your first try with our comprehensive courses for Doctors, Dentists, Nurses, Pharmacists, and Lab Technicians. Make your dream career in Abu Dhabi with us.",
            "brochure": "/CourseImage/DOH Exam Course.svg",
            "audfees": "637 AUD",
            "inrfees": "35,000 INR",
            "duration": "6 Months",
            "brochureLink": "",
            "students": "1500+",
            "location": "Global",
            "courseImage": "https://assets.academically.com/course/EvRS0d9tDPit7SfgfCO2iV9xlVojGyn1ibec0S2d.jpg",
            "link": "https://youtu.be/1sdqo4e97HE",
            "pathname": "/doh-exam-preparation-course"
        },
        {
            "name": "Physician-Clinical Drug Development",
            "category": "Job Assistance",
            "description": "Build a successful career beyond clinical practice with Academically's Executive Programme in Clinical Drug Development. Designed primarily for MBBS, MD, and MS doctors, this 5-month online programme prepares physicians for high-impact careers in Clinical Research, Pharmacovigilance, Medical Affairs, and the pharmaceutical industry. Gain practical expertise in the complete drug development lifecycle, including clinical trials, regulatory pathways, drug safety, medical review, and scientific communication through real-world case studies, clinical trial simulations, and capstone projects. Learn directly from global industry experts, receive personalised mentorship, interview preparation, career guidance, and placement support, and develop the industry-ready skills leading pharmaceutical companies, CROs, and biotech organisations seek for high paying job opportunities like drug safety physician, clinical trials investigator, medical monitor and so on.",
            "brochure": "/CourseImage/CDD.png",
            "audfees": "3550 AUD",
            "inrfees": "2,36,000 INR including GST",
            "duration": "5 Months",
            "brochureLink": "https://drive.google.com/file/d/1ofQPSUGdQHFTghGxhiCzEXW2Lfb9RjMm/view?usp=sharing",
            "students": "500+",
            "location": "Global",
            "courseImage": "https://assets.academically.com/course/6HH1R0honlPjXvd2eSMeIXlo42F7hE2jyFUxhJuT.jpg",
            "link": "",
            "pathname": "/physician-clinical-drug-development"
        },
        {
            "name": "Clinical Drug Development",
            "category": "Job Assistance",
            "description": "Build a successful career in global clinical research with Academically's Executive Programme in Clinical Drug Development. Designed for doctors, pharmacists, dentists, nurses, allied health professionals, and life science graduates, this 5-month online programme delivers industry-focused training to become medical reviewer, medical advisor, medical writer, regulatory affairs, clinical research associate, clinical research coordinator and more. Learn from industry experts through real-world case studies, clinical trial simulations, capstone projects, and hands-on assignments that mirror pharmaceutical industry workflows. Develop job-ready skills in drug development, safety reporting, regulatory compliance, and scientific communication while benefiting from 1:1 personalised mentorship, interview preparation, career guidance, and placement support. Gain the confidence to pursue high paying job opportunities across leading pharmaceutical companies, CROs, and biotech organisations in India and worldwide.",
            "brochure": "/CourseImage/Clinical-Drug-Development.png",
            "audfees": "3550 AUD",
            "inrfees": "2,36,000 INR including GST",
            "duration": "5 Months",
            "brochureLink": "https://drive.google.com/file/d/1UC8UM-thJ2ejYzWZ_3RC_kCJKlBjWfbO/view?usp=sharing",
            "students": "600+",
            "location": "India",
            "courseImage": "https://assets.academically.com/course/6HH1R0honlPjXvd2eSMeIXlo42F7hE2jyFUxhJuT.jpg",
            "link": "",
            "pathname": "/clinical-drug-development"
        },
        {
            "name": "Medical Affairs",
            "category": "Job Assistance",
            "description": "Build a successful career in the pharmaceutical industry with Academically's Executive Programme in Medical Affairs. Designed for doctors, pharmacists, dentists, life science graduates, and PhD holders, this 5-month online course offers industry-focused training, practical capstone projects, expert mentorship, and dedicated job assistance. Learn medical affairs, KOL engagement, scientific communication, clinical research, publication strategy, and evidence generation while developing skills that employers value. With interview preparation, career guidance, and placement support, the programme helps you confidently step into Medical Affairs field, getting high paying MSL job opportunities across leading pharmaceutical and healthcare organisations.",
            "brochure": "/CourseImage/MA.png",
            "audfees": "3550 AUD",
            "inrfees": "2,36,000 INR including GST",
            "duration": "5 Months",
            "brochureLink": "https://drive.google.com/file/d/1VfibdCFribwLdQWIHnC6DjFJRTM8OxfC/view?usp=sharing",
            "students": "500+",
            "location": "Australia",
            "courseImage": "https://assets.academically.com/course/6HH1R0honlPjXvd2eSMeIXlo42F7hE2jyFUxhJuT.jpg",
            "link": "",
            "pathname": "/medical-science-liaison-(msl)"
        }
    ];

    // Find the course that matches the slug (case-insensitive comparison)
    const normalizedPath = (pathName || "").toLowerCase().replace(/^\//, "");

    useEffect(() => {
        setShowFees(initialShowFees);
        if (hasServerData) {
            setDbCourse(initialCourse);
            setUnavailable(isUnavailable);
            setLoading(false);
            setFetchFailed(false);
        }
    }, [initialShowFees, initialCourse, hasServerData, isUnavailable]);

    useEffect(() => {
        if (hasServerData) {
            return;
        }

        let active = true;
        const fetchCourseAndSettings = async () => {
            setLoading(true);
            try {
                const settingsPromise = fetch("/api/settings", { cache: "no-store" });
                const coursePromise = normalizedPath
                    ? fetch(`/api/brochures/${encodeURIComponent(normalizedPath)}`, { cache: "no-store" })
                    : Promise.resolve(null);

                const [settingsRes, courseRes] = await Promise.all([
                    settingsPromise,
                    coursePromise,
                ]);

                if (settingsRes?.ok) {
                    const settingsData = await settingsRes.json();
                    if (typeof settingsData?.showFees === "boolean" && active) {
                        setShowFees(settingsData.showFees);
                    }
                }

                if (courseRes?.ok) {
                    const data = await courseRes.json();
                    if (data && data.name && active) {
                        setDbCourse(data);
                        setUnavailable(false);
                        setFetchFailed(false);
                    }
                } else if (courseRes?.status === 404 && active) {
                    setDbCourse(null);
                    setUnavailable(true);
                    setFetchFailed(false);
                } else if (courseRes && !hasServerData && active) {
                    setFetchFailed(true);
                }
            } catch (err) {
                console.error("Failed to load dynamic brochure from API:", err);
                if (!hasServerData && active) {
                    setFetchFailed(true);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };
        fetchCourseAndSettings();
        return () => {
            active = false;
        };
    }, [normalizedPath, hasServerData]);

    const fallbackCourse = coursesObject.find(course => {
        const cPath = (course.pathname || "").toLowerCase().replace(/^\//, "");
        const cSlug = (course.name || "").toLowerCase().replace(/\s+/g, "-");
        return cPath === normalizedPath || cSlug === normalizedPath;
    });

    const coursed = dbCourse || (fetchFailed && !unavailable ? fallbackCourse : null);

    const getYouTubeEmbedURL = (url) => {
        if (!url || typeof url !== "string") return "";
        try {
            const parsedUrl = new URL(url);
            const videoId = parsedUrl.searchParams.get("v");
            if (!videoId && parsedUrl.hostname === "youtu.be") {
                return `https://www.youtube.com/embed/${parsedUrl.pathname.slice(1)}`;
            }
            if (videoId) {
                return `https://www.youtube.com/embed/${videoId}`;
            }
            return url;
        } catch (error) {
            console.error("Invalid YouTube URL", error);
            return "";
        }
    };

    const embedUrl = getYouTubeEmbedURL(coursed?.link);
    const isJobAssistancePath = [
        "clinical-drug-development", 
        "physician-clinical-drug-development", 
        "medical-affairs", 
        "medical-science-liaison-(msl)"
    ].includes(normalizedPath);

    const showImage = isJobAssistancePath || !coursed?.link || !embedUrl;

    const formattedBrochureImg = formatS3Url(coursed?.brochure) || (normalizedPath.includes("msl") || normalizedPath.includes("medical-affairs") 
        ? "/CourseImage/MSL.png" 
        : (coursed?.location === "India" ? "/CourseImage/Clinical-Drug-Development.png" : "/CourseImage/CDD.png"));

    const brochureUrl = formatS3Url(coursed?.brochureLink) || "";
    const category = coursed?.category || "";
    const descriptionText = coursed?.description || "";
    const firstSentenceEnd = descriptionText.search(/[.!?](\s|$)/);
    const heroSummary =
        firstSentenceEnd > 40 && firstSentenceEnd < 260
            ? descriptionText.slice(0, firstSentenceEnd + 1)
            : descriptionText.length > 220
                ? `${descriptionText.slice(0, 220).trim()}…`
                : descriptionText;

    const pageShell = (children) => (
        <main
            className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-[#F0FDFB]/70 via-[#F8FAFC] to-[#F8FAFC] px-4 pb-20 pt-24 text-slate-900 sm:px-8 sm:pt-28 lg:px-12"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
            <div className="mx-auto max-w-7xl">{children}</div>
        </main>
    );

    if (loading) {
        return pageShell(
            <div className="flex min-h-[60vh] flex-col items-center justify-center">
                <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#00D9B7] border-t-transparent" />
                <p className="text-sm font-medium text-slate-500">Loading course…</p>
            </div>
        );
    }

    if (unavailable || !coursed) {
        return pageShell(
            <div className="mx-auto mt-10 flex max-w-xl flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center shadow-sm">
                <h1 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">Course not available</h1>
                <p className="mt-2 max-w-md text-sm text-slate-500">
                    This course is currently unpublished or could not be found.
                </p>
                <Link
                    href="/"
                    className="mt-6 flex items-center gap-2 rounded-xl bg-[#00D9B7] px-6 py-3 text-sm font-bold text-[#030A21] shadow-md shadow-[#00D9B7]/25 transition-all hover:-translate-y-0.5 hover:bg-[#00C4A7]"
                >
                    Browse all courses
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
            </div>
        );
    }

    const factCards = [
        { icon: Clock, label: "Course duration", value: coursed?.duration },
        { icon: Users, label: "Students enrolled", value: coursed?.students },
        ...(showFees
            ? [
                { icon: Wallet, label: "Course fee (AUD)", value: coursed?.audfees },
                { icon: IndianRupee, label: "Course fee (INR)", value: coursed?.inrfees },
            ]
            : [{ icon: MapPin, label: "Location", value: coursed?.location }]),
    ].filter((fact) => fact.value);

    const glanceRows = [
        { label: "Duration", value: coursed?.duration },
        { label: "Location", value: coursed?.location },
        { label: "Profession", value: category },
        { label: "Enrolled", value: coursed?.students },
    ].filter((row) => row.value);

    const headlineFee = showFees ? coursed?.audfees || coursed?.inrfees : "";

    return pageShell(
        <>
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm font-medium text-slate-500">
                <Link href="/" className="transition-colors hover:text-[#00A88F]">
                    Our Courses
                </Link>
                {category && (
                    <>
                        <ChevronRight className="h-4 w-4 text-slate-300" aria-hidden="true" />
                        <Link
                            href={`/preview/${encodeURIComponent(category)}`}
                            className="transition-colors hover:text-[#00A88F]"
                        >
                            {category}
                        </Link>
                    </>
                )}
                <ChevronRight className="h-4 w-4 text-slate-300" aria-hidden="true" />
                <span className="line-clamp-1 text-slate-800">{coursed?.name}</span>
            </nav>

            {/* Hero */}
            <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col lg:col-span-6">
                    <div className="mb-5 inline-flex items-center gap-2 self-start rounded-full border border-[#00D9B7]/40 bg-[#E6F8F5] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#00A88F]">
                        <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        <span>{[coursed?.location, category].filter(Boolean).join(" · ") || "Course"}</span>
                    </div>

                    <h1 className="mb-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[44px]">
                        {coursed?.name}
                    </h1>

                    {heroSummary && (
                        <p className="mb-8 max-w-xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
                            {heroSummary}
                        </p>
                    )}

                    <div className="mb-8 flex flex-wrap items-center gap-4">
                        {brochureUrl ? (
                            <a
                                href={brochureUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-2.5 rounded-xl bg-[#00D9B7] px-6 py-3.5 text-sm font-bold text-[#030A21] shadow-md shadow-[#00D9B7]/25 transition-all hover:-translate-y-0.5 hover:bg-[#00C4A7] sm:text-base"
                            >
                                <Download className="h-4 w-4" aria-hidden="true" />
                                Download Brochure
                            </a>
                        ) : null}
                        {category && (
                            <Link
                                href={`/preview/${encodeURIComponent(category)}`}
                                className="rounded-xl border-2 border-[#00D9B7] px-6 py-3 text-sm font-bold text-[#00A88F] transition-all hover:bg-[#00D9B7]/10 sm:text-base"
                            >
                                More {category} Courses
                            </Link>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-4 text-xs font-semibold text-slate-600 sm:gap-4 sm:text-sm">
                        {coursed?.duration && (
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-[#00D9B7]" aria-hidden="true" />
                                <strong className="font-bold text-slate-900">{coursed.duration}</strong>
                            </div>
                        )}
                        {coursed?.students && (
                            <>
                                <span className="font-bold text-slate-300">•</span>
                                <div className="flex items-center gap-2">
                                    <Users className="h-4 w-4 text-[#00D9B7]" aria-hidden="true" />
                                    <span>
                                        <strong className="font-bold text-slate-900">{coursed.students}</strong> students enrolled
                                    </span>
                                </div>
                            </>
                        )}
                        {coursed?.location && (
                            <>
                                <span className="font-bold text-slate-300">•</span>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-[#00D9B7]" aria-hidden="true" />
                                    <strong className="font-bold text-slate-900">{coursed.location}</strong>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Media */}
                <div className="relative lg:col-span-6">
                    <div className="absolute inset-0 scale-105 -rotate-1 rounded-3xl bg-gradient-to-tr from-[#E6F8F5]/80 via-[#F0FDFB] to-[#E6F3FF]/70" aria-hidden="true" />
                    <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl">
                        {showImage ? (
                            <div className="relative aspect-[3/2]">
                                <Image
                                    src={formattedBrochureImg}
                                    alt={coursed?.name || "Course image"}
                                    fill
                                    priority
                                    sizes="(min-width: 1024px) 600px, 100vw"
                                    unoptimized={!shouldOptimizeImage(formattedBrochureImg)}
                                    className="object-cover"
                                />
                            </div>
                        ) : (
                            <div className="relative aspect-video">
                                <iframe
                                    src={embedUrl}
                                    title={`${coursed?.name || "Course"} video`}
                                    className="absolute inset-0 h-full w-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Key facts */}
            {factCards.length > 0 && (
                <section className={`mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 ${factCards.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                    {factCards.map(({ icon: Icon, label, value }) => (
                        <div
                            key={label}
                            className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00D9B7]/50 hover:shadow-md"
                        >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6F8F5] text-[#00A88F]">
                                <Icon className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
                                <p className="mt-0.5 truncate text-base font-bold text-[#0F172A]">{value}</p>
                            </div>
                        </div>
                    ))}
                </section>
            )}

            {/* About + at a glance */}
            <section className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8">
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-2xl">About this course</h2>
                    <div className="mt-3 h-1 w-12 rounded-full bg-[#00D9B7]" aria-hidden="true" />
                    <p className="mt-5 whitespace-pre-line text-[15px] leading-relaxed text-slate-600">
                        {descriptionText}
                    </p>
                </div>

                <aside className="overflow-hidden rounded-2xl border border-slate-700/50 bg-gradient-to-br from-[#16273D] via-[#121F33] to-[#0E1726] shadow-xl lg:sticky lg:top-28 lg:col-span-4">
                    <div className="p-6">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#00D9B7]">Course at a glance</p>
                        <h3 className="mt-2 text-lg font-bold leading-snug text-white">{coursed?.name}</h3>
                        <dl className="mt-5 divide-y divide-slate-700/60">
                            {glanceRows.map((row) => (
                                <div key={row.label} className="flex items-center justify-between gap-4 py-3 text-sm">
                                    <dt className="text-slate-400">{row.label}</dt>
                                    <dd className="text-right font-semibold text-slate-100">{row.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-slate-800/80 bg-[#0A111C]/90 px-6 py-4">
                        <span className="truncate rounded-lg bg-[#00D9B7] px-3 py-1 text-xs font-extrabold text-[#030A21] shadow-md shadow-[#00D9B7]/25">
                            {headlineFee || "Fees on request"}
                        </span>
                        {brochureUrl ? (
                            <a
                                href={brochureUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="group flex shrink-0 items-center gap-1 text-sm font-medium text-slate-200 transition-colors hover:text-white"
                            >
                                Brochure
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </a>
                        ) : null}
                    </div>
                </aside>
            </section>

            {/* CTA banner */}
            <section className="mt-14 overflow-hidden rounded-2xl border border-slate-700/50 bg-gradient-to-br from-[#16273D] via-[#121F33] to-[#0E1726] px-6 py-10 shadow-xl sm:px-10 sm:py-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-2xl">
                        <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                            Your Success Story Could Be{" "}
                            <span className="bg-gradient-to-r from-[#00D9B7] via-[#00C4A7] to-[#00A88F] bg-clip-text text-transparent">
                                Next.
                            </span>
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                            See how healthcare professionals trained with Academically cleared their exams and built careers abroad.
                        </p>
                    </div>
                    <a
                        href="https://academically.com/success-stories/"
                        className="flex shrink-0 items-center gap-2.5 self-start rounded-xl bg-[#00D9B7] px-6 py-3.5 text-sm font-bold text-[#030A21] shadow-md shadow-[#00D9B7]/25 transition-all hover:-translate-y-0.5 hover:bg-[#00C4A7] sm:text-base lg:self-auto"
                    >
                        Read Success Stories
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                </div>
            </section>
        </>
    );
}

export default CourseDetailsPage;
