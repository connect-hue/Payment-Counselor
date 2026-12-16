"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useParams, usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import SearchBar from "./SearchBar";
import CourseList from "./CourseList";
import { formatS3Url } from "../utils/s3Helpers";
import { ArrowRight, BookOpen, ChevronRight, Globe2, GraduationCap, Users } from "lucide-react";


const coursesObject = {
  'Pharmacist': [
    {
      name: 'OPRA Exam Preparation Course',
      category: 'Australia',
      description: 'Pass the Overseas Pharmacist Readiness Assessment (OPRA) exam on your first attempt with the best online OPRA coaching. Our OPRA preparation course includes online classes, extensive study resources, and AI-driven mock tests, making it the ideal OPRA Exam Preparation Course for international pharmacists seeking to move to and practise in Australia. Enrol in our trusted course today and confidently pass the Overseas Pharmacist Readiness Assessment (OPRA) exam with ease.',
      brochure: '/CourseImage/OPRA EXAM Preparation Course.svg',
      brochureLink: 'https://drive.google.com/file/d/1YvkL3hdh2qgQfLkpfVXfZeEcXQ84RLJk/view?usp=sharing',
      duration: '4 Months',
      audfees: '2400 AUD',
      inrfees: '1,34,095 INR',
      students: '1500+',
      location: 'Australia',
      courseImage: 'https://assets.academically.com/course/BGqIOppn2my3OG7VuqtmfGWKPh01c5oXK2FuCgmE.jpg',
      link: 'https://youtu.be/N3gZs_jLqrk'
    },
    {
      name: 'GPAT Exam Preparation Course',
      category: 'Pharmacist',
      description: 'Pass the Graduate Pharmacy Aptitude Test (GPAT) on your first attempt with our comprehensive GPAT Preparation Course! Designed for BPharm graduates aiming to pursue an MPharm program, this course offers everything you need to succeed: complete study materials, interactive online classes, previous year question banks, AI-driven mock tests, and more. With our GPAT Preparation Course, you\'ll be fully prepared to excel in the GPAT and secure admission to the top MPharmacy colleges in India. Enrol today to achieve your academic and career goals!',
      brochure: '/CourseImage/GPAT EXAM.svg',
      audfees: '275 AUD',
      inrfees: '14,999 INR',
      brochureLink: 'https://drive.google.com/file/d/1epgTbFXvkxsXpo8thIZhDSrypxi6hmv8/view?usp=sharing',
      duration: '4 Months',
      students: '2000+',
      location: 'India',
      courseImage: 'https://assets.academically.com/course/znGUIriWGLvKqjy9Q3XqLbo9xSGZPelBPJ17qwdZ.jpg',
      link: 'https://youtu.be/4e3jHkSHUgo'
    },
    {
      name: 'OPRA Exam Crash Course',
      category: 'Pharmacist',
      description: 'The OPRA preparation crash course by Academically is a cost-effective way to clear the Knowledge Assessment of Pharmaceutical Sciences (OPRA) Exam. This course offers you all the resources you need without having to go anywhere.',
      brochure: '/CourseImage/OPRA EXAM CRASH COURSE.svg',
      brochureLink: 'https://drive.google.com/file/d/1YvkL3hdh2qgQfLkpfVXfZeEcXQ84RLJk/view?usp=sharing',
      duration: '4 Months',
      audfees: '2000 AUD',
      inrfees: '1,10,000 INR',
      students: '800+',
      location: 'Australia',
      courseImage: 'https://assets.academically.com/course/m9OxRX1uyBiNmDXBsDZ4QxExXFnbpwfxy2jXEAC8.jpg',
      link: 'https://youtu.be/N3gZs_jLqrk'
    },
    {
      name: 'NIPER JEE Exam Preparation Course',
      category: 'Pharmacist',
      description: 'Enrolling in Academically\'s NIPER JEE Preparation Course can help you pass the National Institutes of Pharmaceutical Education and Research Joint Entrance Exam (NIPER JEE) on the first attempt. Study materials, recorded and live lectures, AI-powered practice exams, and individualized coaching are all available in this extensive course. You will be well-prepared for the test with our NIPER JEE Preparation Course, increasing your chances of getting accepted into this highly prestigious institution.',
      brochure: '/CourseImage/NIPER JEE EXAM Preparation Course.svg',
      audfees: '275 AUD',
      inrfees: '14,999 INR',
      brochureLink: 'https://drive.google.com/file/d/1epgTbFXvkxsXpo8thIZhDSrypxi6hmv8/view?usp=sharing',
      duration: '4 Months',
      students: '1200+',
      location: 'India',
      courseImage: 'https://assets.academically.com/course/bDMKepLpAmoRMxuo80So3VfZo6Evo0z8b8Y2pLfi.jpg',
      link: 'https://youtu.be/RrmAJdaIWrA'
    },
    {
      name: 'New Zealand OPRA Exam Coaching and Preparation Course',
      category: 'Pharmacist',
      description: 'Best NZ OPRA Exam Coaching around the globe. Crack the OPRA Exam on your first attempt through our specialised online classes, tailored study materials, and AI-based OPRA mock tests for pharmacists aspiring to make a career in New Zealand (NZ).',
      brochure: '/CourseImage/New Zealand OPRA EXAM COURSE.svg',
      audfees: '2400 AUD',
      inrfees: '1,34,095 INR',
      brochureLink: 'https://drive.google.com/file/d/1YvkL3hdh2qgQfLkpfVXfZeEcXQ84RLJk/view?usp=sharing',// new brochure
      duration: '4 Months',
      students: '1000+',
      location: 'New Zealand',
      courseImage: 'https://assets.academically.com/course/cnO0YNVGd0uU9X7K2ujYelMGUyIK4VUseKmi64z5.jpg',
      link: 'https://youtu.be/4bhDplI-XSY'
    },
    {
      name: 'PSI Pharmacy Equivalence Exam (TCQR)',
      category: 'Pharmacist',
      description: 'Clear the Pharmaceutical Society of Ireland Equivalence Examination on your first attempt with our online course designed for professional pharmacists trying to migrate to Ireland.',
      brochure: '/CourseImage/PSI Pharmacy Equivalence EXAM.svg',
      audfees: '2400 AUD',
      inrfees: '1,34,660 INR',
      brochureLink: 'https://drive.google.com/file/d/1rZsex4ShxAlvpfZgBfHJZk1_lanDtPS3/view?usp=sharing',
      duration: '4 Months',
      students: '900+',
      location: 'Ireland',
      courseImage: 'https://assets.academically.com/course/MfoqqJ3CMVO7gmN5MUjaYxtGTB3UII89r7XxbWpn.jpg',
      link: 'https://youtu.be/btnftDz7mfU'
    },
    // {
    //   name: 'Pharmaceutical Calculations Course',
    //   category: 'Pharmacist',
    //   description: 'Pharmaceutical Calculations is a vital course that equips students with mathematical skills and problem-solving abilities. Enrol in this course by Academically to ace the section on pharmaceutical calculation in the KAPS, PEBC, DHA exam, and other pharmacy exams you are preparing for.',
    // brochure: '/CourseImage/niper.svg',
    //   fees: '500 USD',
    //   brochureLink: '',
    //   students: '1500+',
    //   location: 'Global',
    //   courseImage: 'https://assets.academically.com/course/baIzQaTTfk0phRiTD5JFpOi4iHpTfQD7IgxXWaWM.jpg',
    //   link: 'https://youtu.be/jDOV5ZXpZHE'
    // },
    {
      name: 'SPLE Preparation Course',
      category: 'Pharmacist',
      description: 'Clear the Saudi Pharmacist Licensure Examination on your first attempt with our online course designed for professional pharmacists trying to migrate to Saudi Arabia.',
      brochure: '/CourseImage/SPLE EXAM.svg',
      audfees: '637 AUD',
      inrfees: '35,000 INR',
      brochureLink: 'https://drive.google.com/file/d/17ecwcMLhSrCFgg8dpsFstphQ73QkbjdL/view?usp=sharing',
      duration: '6 Months',
      students: '1100+',
      location: 'Saudi Arabia',
      courseImage: 'https://assets.academically.com/course/YykiyUJwc4EK6LzpIwA8VFqnNDZRmyzHGaO8UKNV.jpg',
      link: 'https://youtu.be/As36LK4QRD8'
    },
    {
      name: 'Oman Prometric Exam Preparation Course for Pharmacists',
      category: 'Pharmacist',
      description: 'Pass the Oman Prometric Exam for pharmacists on your first attempt with the Best Oman Pharmacist Exam Coaching—comprehensive online classes, study materials, and AI-based mock tests. Our Oman Pharmacy Preparation course is designed for experienced pharmacists who want to migrate to and practice pharmacy in Oman. Clear the Omani Examination for Pharmacists with confidence and ease. Join our proven program today!',
      brochure: '/CourseImage/OMAN Prometric Exam.svg',
      audfees: '637 AUD',
      inrfees: '35,000 INR',
      brochureLink: 'https://drive.google.com/file/d/17ecwcMLhSrCFgg8dpsFstphQ73QkbjdL/view?usp=sharing',
      duration: '6 Months',
      students: '700+',
      location: 'Oman',
      courseImage: 'https://assets.academically.com/course/AFOWNHSXuVtInHEkOx6Oe5uOsTw2O2eJ5EGuitKl.jpg',
      link: 'https://youtu.be/HJDO7abS9mg'
    },
    {
      name: 'DHA Exam Preparation Course for Pharmacists',
      category: 'Pharmacist',
      description: 'Get the best coaching for the Dubai Health Authority (DHA) Exam to become a licensed pharmacist in Dubai. For pharmacists who want to make their career in Dubai, our specialised online classes, tailored study materials, and AI-based mock tests are designed to help you crack the DHA Exam on your first attempt.',
      brochure: '/CourseImage/DHA EXAM Preparation Course for Pharmacists.svg',
      audfees: '637 AUD',
      inrfees: '35,000 INR',
      brochureLink: 'https://drive.google.com/file/d/17ecwcMLhSrCFgg8dpsFstphQ73QkbjdL/view?usp=sharing',
      duration: '6 Months',
      students: '1300+',
      location: 'Dubai',
      courseImage: 'https://assets.academically.com/course/drff20EUtbGOhOoPnkuTd3GHUTeNlvjarWmVFwWa.jpg',
      link: 'https://youtu.be/7aEgg4qJAzc'
    },
    {
      name: 'Australian Pharmacy Intern Written & Oral Exam Preparation Course',
      category: 'Pharmacist',
      description: 'Clear the pharmacist Intern Oral Exam on your first attempt through our specialised online course tailored for pharmacists aspiring to make a career in Australia.',
      brochure: '/CourseImage/Australian Pharmacy Intern.svg',
      audfees: '2400 AUD',
      inrfees: '1,30,000 INR',
      duration: '4 Months',
      brochureLink: '',
      students: '1200+',
      location: 'Australia',
      courseImage: 'https://assets.academically.com/course/drff20EUtbGOhOoPnkuTd3GHUTeNlvjarWmVFwWa.jpg',
      link: ''
    },
    {
      name: 'PEBC Exam Preparation Course',
      category: 'Pharmacist',
      description: 'Clear the Pharmacy Examining Board of Canada (PEBC) Exam on your first attempt through our specialised online course tailored for pharmacists aspiring to make a career in Canada.',
      brochure: '/CourseImage/PEBC EXAM.svg',
      audfees: '2000 AUD',
      inrfees: '1,12,500 INR',
      duration: '6 Months',
      brochureLink: '',
      students: '1400+',
      location: 'Canada',
      courseImage: 'https://assets.academically.com/course/uGf0baDvk8uaj1L2oLdZUtYQP2p1ICB2eTrR7lYv.jpg',
      link: 'https://assets.academically.com/course/pebc-exam-preparation-course/1711966574.mp4'
    },
    {
      name: 'MOH Exam Preparation Course',
      category: 'Pharmacist',
      description: 'Pass the Ministry of Health (MOH) Exam on your first try with our comprehensive courses for Doctors, Dentists, Nurses, Pharmacists, and Lab Technicians. Make your dream career in the United Arab Emirates (UAE) with us.',
      brochure: '/CourseImage/MOH EXAM.svg',
      audfees: '637 AUD',
      inrfees: '35,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/17ecwcMLhSrCFgg8dpsFstphQ73QkbjdL/view?usp=sharing', //confirm
      students: '900+',
      location: 'UAE',
      courseImage: 'https://assets.academically.com/course/2Df2QwQCYShiDZhjlhabz6UWlClET58m9RZpqNXg.jpg',
      link: 'https://youtu.be/V0JOB_gw_pA'
    },
    {
      name: 'Qatar Prometric Exam Preparation Course for Pharmacists',
      category: 'Pharmacist',
      description: 'Pass the Qatar Prometric Exam for pharmacists on your first attempt with the best Qatar Pharmacist Exam Coaching. You will get comprehensive online classes, study materials, and AI-based mock tests in this. Our Qatar Prometric Exam Preparation course is designed for experienced pharmacists looking to migrate and practice pharmacy in Qatar, where the pharmacist\'s salary in Qatar is tax-free and has many additional benefits. Clear the Qatar Examination for Pharmacists with confidence and ease. Join our proven program today!',
      brochure: '/CourseImage/Qatar Prometric Exam.svg',
      inrfees: '35,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/17ecwcMLhSrCFgg8dpsFstphQ73QkbjdL/view?usp=sharing',
      students: '1100+',
      location: 'Qatar',
      courseImage: 'https://assets.academically.com/course/r4Eb70XRkw5gyqqaqIP7AWMO7ZXhN755l9q5hVVg.jpg',
      link: ''
    },
    {
      name: 'Kuwait MOH Pharmacy Exam Coaching & Preparation Course',
      category: 'Pharmacist',
      description: 'Pass the Kuwait MOH Exam for pharmacists on your first attempt with the best MOH Pharmacist Exam Coaching for Kuwait. In this course, you will get comprehensive online classes, study materials, and AI-based mock tests. Our Kuwait MOH Exam Preparation course is designed for experienced pharmacists who want to migrate to and practise pharmacy in Kuwait. Clear the Kuwait MOH Exam for Pharmacists with confidence and ease. Enrol today and start your journey to a pharmacy career in Kuwait!',
      brochure: '/CourseImage/Kuwait EXAM Preparation Course.svg',
      inrfees: '1000 KWD',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/17ecwcMLhSrCFgg8dpsFstphQ73QkbjdL/view?usp=sharing',
      students: '1100+',
      location: 'Kuwait',
      courseImage: 'https://assets.academically.com/course/5Kh5xBsKwd9dfM965hje1SDL6sDykJrc928kWQlC.jpg',
      link: ''
    },
    {
      name: 'Bahrain Pharmacy Licensure Examination (BPLE) Preparation Course',
      category: 'Pharmacist',
      description: 'Clear the Bahrain Pharmacy Licensure Examination (BPLE) exam on your first attempt with the best online BPLE coaching. Our BPLE preparation course includes online classes, extensive study resources, and AI-driven mock tests, making it the ideal BPLE Preparation Course for international pharmacists seeking to move to and practise in Bahrain. Enrol in our trusted course today and easily pass the Bahrain Pharmacy Licensure Examination (BPLE) exam for pharmacists.',
      brochure: '/CourseImage/bple.svg',
      inrfees: '35,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/17ecwcMLhSrCFgg8dpsFstphQ73QkbjdL/view?usp=sharing',
      students: '1000+',
      location: 'Bahrain',
      courseImage: 'https://assets.academically.com/course/BdxK898fP2ymxKOLL2hSW3BLVBoKB5QR6GeGlkMg.jpg',
      link: ''
    }
  ],
  'Nursing': [
    {
      name: 'NCLEX Exam Preparation Course',
      category: 'Nursing',
      description: 'Clear the National Council Licensure Examination for Registered Nurses (NCLEX-RN) on your first attempt with our online course designed for professional nurses trying to migrate to Australia, the USA, Canada, Ireland, the Netherlands or any other country.',
      brochure: '/CourseImage/NCLEX.svg',
      audfees: '1000 AUD',
      inrfees: '55,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/1xuZHGUemWWy7FVnNhdKc_wo_1cbbpfyh/view?usp=sharing',
      students: '1800+',
      location: 'Australia',
      courseImage: 'https://assets.academically.com/course/eUHZuvpIssBu2lIQCgp3QMF63tLSKeUdTHqVEs8E.jpg',
      link: 'https://youtu.be/2ScjWYC885E'
    },
    {
      name: 'NCLEX Exam Preparation Crash Course',
      category: 'Nursing',
      description: 'An easy and cost-effective course to help you clear the NCLEX exam at your own pace, in your own time. Academically has curated this compact yet comprehensive online course to help global nursing professionals clear the National Council Licensure Examination for Registered Nurses (NCLEX-RN).',
      brochure: '/CourseImage/NCLEXExamCrashCourse.svg',
      audfees: '1000 AUD',
      inrfees: '55,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/1xuZHGUemWWy7FVnNhdKc_wo_1cbbpfyh/view?usp=sharing',
      students: '1200+',
      location: 'Australia',
      courseImage: 'https://assets.academically.com/course/yaTA4NGPm0EEEn2PCHwnN18MNTpUOXjKdOnZS43p.jpg',
      link: 'https://youtu.be/2ScjWYC885E'
    }
  ],
  'Physiotherapist': [
    {
      name: 'APC Written Assessment Preparation Course',
      category: 'Physiotherapist',
      description: 'Clear the Australian Physiotherapy Council Exam on your first attempt with our preparation course tailored to meet the needs of qualified physiotherapists planning to migrate to Australia.',
      brochure: '/CourseImage/APC Exam Course.svg',
      audfees: '3200 AUD',
      inrfees: '1,75,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/1rr2fXpuH9IevWQUtvOVN4_Srjj6DMvKG/view?usp=sharing',
      students: '1300+',
      location: 'Australia',
      courseImage: 'https://assets.academically.com/course/JktyX0uJZ2uZJTJtxGlGFwDu4byvfHZBKUUvsOrL.jpg',
      link: 'https://youtu.be/PmYNLZTnieU'
    },
    {
      name: 'HCPC Registration for Physiotherapists',
      category: 'Physiotherapist',
      description: 'To become a registered physiotherapist in the United Kingdom, you must register with the Health and Care Professions Council (HCPC). The HCPC Registration Guidance Program by Academically offers a specially designed, step-by-step guide to help you through the registration process for HCPC and become a registered physiotherapist in the United Kingdom.',
      brochure: '/CourseImage/HCPC Exam Course.svg',
      audfees: '1500 AUD for UK + 1000 AUD for NZ ',
      inrfees: '82,500 INR for UK + 55,000 INR for NZ ',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/1ZVY-F0MLCpihgSpSYUvgqMNw6fy-DNwj/view?usp=sharing',
      students: '1000+',
      location: 'United Kingdom',
      link: '',
      courseImage: 'https://assets.academically.com/course/I6iG9xSILdzU9gMVSxjayAeCKuXa4Kea3dZVsJbE.jpg'
    },
    {
      name: 'GULF Physiotherapist Exam Preparation Course',
      category: 'Physiotherapist',
      description: 'Clear physiotherapy licensure exams for Gulf countries like UAE, Qatar, Kuwait, Bahrain & Abu Dhabi on your first attempt with expert online coaching. Learn through live classes by Gulf-registered physiotherapists, get study materials, AI-powered mock tests, case-based practice, expert guidance & community support and everything you need to confidently pass exams. Enroll today and prepare to practice in Gulf countries with confidence.',
      brochure: '/CourseImage/Physio.svg',
      audfees: '637 AUD',
      inrfees: '35,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/1PYiu2D1fMJ1z4r8UYjI0Y1AyvEFAgR9i/view',
      students: '1200+',
      location: 'Dubai',
      courseImage: 'https://assets.academically.com/course/I6iG9xSILdzU9gMVSxjayAeCKuXa4Kea3dZVsJbE.jpg',
      link: '/CourseImage/Physio.svg'
    }
  ],
  'Doctor': [
    {
      name: 'AMC Exam Preparation Course',
      category: 'Medical Doctor',
      description: 'Clear the Australian Medical Council (AMC) Exam on your first attempt with the top-notch and best AMC coaching online. Our program features comprehensive online classes, extensive study materials, and AI-driven mock tests, making it the perfect AMC Exam Preparation Course for international doctors aiming to migrate to and practice in Australia. Enroll in our proven program today and pass the Australian Medical Council Exam with confidence and ease.',
      brochure: '/CourseImage/AMCexam.svg',
      audfees: '3200 AUD',
      inrfees: '1,75,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/1csAGYP5KHLuQ8odeOKDYptnMW-jeZcvT/view?usp=sharing',
      students: '1800+',
      location: 'Australia',
      courseImage: 'https://assets.academically.com/course/6HH1R0honlPjXvd2eSMeIXlo42F7hE2jyFUxhJuT.jpg',
      link: 'https://youtu.be/cyKpBv_xGl0'
    },
    {
      name: 'AMC Clinical Exam Preparation Course',
      category: 'Medical Doctor',
      description: 'Pass the Australian Medical Council (AMC) Clinical Exam on your first attempt with the best online coaching. Our course aims to prepare candidates for the AMC 2 Clinical Examination with proper clinical skills like taking patient history, performing physical exams, making accurate diagnoses, and managing cases according to Australian Medical Council guidelines. The course also focuses on practising effective communication skills and building confidence for the AMC Clinical Exam with Adaptive AI-driven AMC clinical tests and role plays with tutors. Enrol in our trusted program today and confidently tackle the Australian Medical Council Clinical Exam (AMC 2)—the best online AMC 2 coaching for Australia.',
      brochure: '/CourseImage/AMCclinical.svg',
      audfees: '3200 AUD',
      inrfees: '1,75,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/1o5NU0HKJ6bfl_ySgikZBoFIV7P40hANm/view?usp=sharing',
      students: '1500+',
      location: 'Australia',
      courseImage: 'https://assets.academically.com/course/p7GoxJNPDkWSm0m7mEbJ6h1kxZOT5pOI9F378Uvp.jpg',
      link: ''
    },
    {
      name: 'NZREX Clinical Exam Preparation Course',
      category: 'Medical Doctor',
      description: 'Qualify New Zealand Registration Exam (NZREX) with Academically’s NZREX clinical Exam preparation course. This course prepares doctors for the NZREX Clinical Examination by developing vital clinical skills, practising effective communication and refining diagnostic skills for the Clinical Exam. This is done with exam-specific role plays with tutors and Adaptive AI-driven NZREX clinical tests. Enrol in our trusted program today and confidently take the New Zealand Registration Exam (NZREX) with the best online NZREX Preparation Course.',
      brochure: '/CourseImage/nzrex.svg',
      inrfees: '1,75,000 INR',
      audfees: '3200 AUD',
      duration: '6 Months',
      brochureLink: '',//after brochure
      students: '1300+',
      location: 'New Zealand',
      courseImage: 'https://assets.academically.com/course/QdMWDIuzD5KjNlJdLKFwm2OD22qgOgsyGcGdlXNq.jpg',
      link: 'https://youtu.be/ImJ4T04FKwg'
    },
    {
      name: 'USMLE Exam Preparation Course',
      category: 'Medical Doctor',
      description: 'Clear the United States Medical Licensing Examination (USMLE) on your first attempt with our online course designed for professional doctors trying to migrate to the USA.',
      brochure: '/CourseImage/USMLE.svg',
      audfees: '1200 AUD',
      inrfees: '66,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/14obSmIapndrgt3sLuLxrfESc224aACt8/view?usp=sharing',
      students: '1900+',
      location: 'USA',
      courseImage: 'https://assets.academically.com/course/XHXAY21uDL1oeBxgMbmvK0RfdhQqHZlw2EhYnYx4.jpg',
      link: 'https://youtu.be/4fIn4F4jl2k'
    },
    {
      name: 'PLAB Exam Preparation Course',
      category: 'Medical Doctor',
      description: 'Ace the Professional and Linguistic Assessments Board (PLAB) test on your first attempt with our online course designed for professional doctors trying to migrate to the UK.',
      brochure: '/CourseImage/PLAB.svg',
      audfees: '2000 AUD',
      inrfees: '1,10,000 INR',
      duration: '6 Months',
      brochureLink: '',
      students: '1400+',
      location: 'UK',
      courseImage: 'https://assets.academically.com/course/pULmrKfQOLAW8d4lLeorWxBV9C2QMYAR1r5RMZo8.jpg',
      link: 'https://youtu.be/5yxr-9ZkHfo'
    },
    {
      name: 'AMC Exam Preparation Crash Course',
      category: 'Medical Doctor',
      description: 'Ace the Australian Medical Council Exam (AMC) on your first attempt with our tailored preparatory course. Our AMC Exam Preparation Crash Course is designed to optimise your success in the AMC exam and set you on the path to a rewarding medical career in Australia.',
      brochure: '/CourseImage/AMCcrash.svg',
      audfees: '2000 AUD',
      inrfees: '1,10,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/1o5NU0HKJ6bfl_ySgikZBoFIV7P40hANm/view?usp=sharing',
      students: '1200+',
      location: 'Australia',
      courseImage: 'https://assets.academically.com/course/y7QITDwO2KA6SoIdRwDjdHcPixZyQm0vxJhuXd6b.jpg',
      link: 'https://youtu.be/cyKpBv_xGl0'
    },
    {
      name: 'GRMLE Exam Preparation Course for Doctors',
      category: 'Medical Doctor',
      description: 'Clear the medical licensure exams for Gulf countries such as UAE, Qatar, Kuwait, Bahrain, Abu Dhabi on your first attempt with the top-notch and best coaching online for DHA, MOH, DHP, KMLE and so on. Our course features live online classes by faculties registered, working and settled in Gulf countries. Get extensive study materials, AI-driven mock tests, community support and easily migrate to and practice in Gulf countries. Enroll in our course today and pass the licensure exams with confidence and ease.',
      brochure: '/CourseImage/Doctor.svg',
      audfees: '2000 AUD',
      inrfees: '1,30,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/1dOUaQXY3B2gqhigsXYrPhvXkeq-Eicjy/view?usp=sharing',
      students: '250+',
      location: 'Dubai',
      courseImage: 'https://assets.academically.com/course/drff20EUtbGOhOoPnkuTd3GHUTeNlvjarWmVFwWa.jpg',
      link: ''
    }
  ],
  'Dentist': [
    {
      name: 'ADC Exam Preparation Course',
      category: 'Dentist',
      description: 'Pass the Australian Dental Council (ADC) Exam on your first attempt with the best ADC coaching by Academically. Our comprehensive online classes, extensive study materials, and AI-based mock tests make our ADC Exam Preparation course ideal for experienced dentists wanting to migrate to and practice in Australia. Join our proven program today and clear the Australian Dental Council Exam confidently and easily.',
      brochure: '/CourseImage/ADC.svg',
      audfees: '3200 AUD',
      inrfees: '1,75,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/1AK9-DuVkdzY3EvXlKLAPBVhVNiDxCGhZ/view?usp=sharing',
      students: '1600+',
      location: 'Australia',
      courseImage: 'https://assets.academically.com/course/2ngM4jvRs9Smdj32jISWAqAcnreAqvHCqcAghSr8.jpg',
      link: 'https://assets.academically.com/course/adc-exam-preparation-course/1719553756.mp4'
    }
  ],
  // 'Veterinary': [
  //   {
  //     name: 'Australasian Veterinary Examination (AVE) Preparation Course',
  //     category: 'Veterinary',
  //     description: 'Achieve success on your first attempt at the Australasian Veterinary Examination (AVE) with our comprehensive online course tailored for experienced veterinary doctors pursuing migration to Australia.',
  // brochure: '/CourseImage/niper.svg',
  //     fees: '1900 AUD',
  //     brochureLink: '',
  //     students: '1400+',
  //     location: 'Australia',
  //     courseImage: 'https://assets.academically.com/course/BdxK898fP2ymxKOLL2hSW3BLVBoKB5QR6GeGlkMg.jpg',
  //     link: ''
  //   }
  // ],
  'Optometrist': [
    {
      name: "OCANZ's COE Exam Preparation Course",
      category: 'Optometrist',
      description: "Ace the Competency in Optometry (COE) Examination on your first attempt through our specialised online course tailored for optometrists aspiring to make a career in Australia.",
      brochure: '/CourseImage/OCANZ.svg',
      audfees: '2000 AUD',
      inrfees: '1,10,000 INR',
      duration: '6 Months',
      brochureLink: 'https://drive.google.com/file/d/1PSo5lFWQPRRkd1HypWu5eXMUPi2HUMKz/view?usp=sharing',
      students: '1300+',
      location: 'Australia',
      courseImage: 'https://assets.academically.com/course/h7hHislDKvVpwiwd6CBenl4O0lIwNqdIlwZCmY1F.jpg',
      link: 'https://youtu.be/d_a16bfimtQ'
    }
  ],

  'Job Assistance': [
    {
      name: 'Physician-Clinical Drug Development',
      category: 'Job Assistance',
      description: 'Build a successful career beyond clinical practice with Academically Executive Programme in Clinical Drug Development. Designed primarily for MBBS, MD, and MS doctors, this 4-month online programme prepares physicians for high-impact careers in Clinical Research, Pharmacovigilance, Medical Affairs, and the pharmaceutical industry. Gain practical expertise in the complete drug development lifecycle, including clinical trials, regulatory pathways, drug safety, medical review, and scientific communication through real-world case studies, clinical trial simulations, and capstone projects. Learn directly from global industry experts, receive personalised mentorship, interview preparation, career guidance, and placement support, and develop the industry-ready skills leading pharmaceutical companies, CROs, and biotech organisations seek for high paying job opportunities like drug safety physician, clinical trials investigator, medical monitor and so on.',
      brochure: '/CourseImage/CDD.png',
      audfees: '2400 AUD',
      inrfees: '1,50,000 INR',
      duration: '4 Months',
      brochureLink: 'https://drive.google.com/file/d/1ofQPSUGdQHFTghGxhiCzEXW2Lfb9RjMm/view?usp=sharing',
      students: '500+',
      location: 'India',
      courseImage: 'https://assets.academically.com/course/6HH1R0honlPjXvd2eSMeIXlo42F7hE2jyFUxhJuT.jpg',
    },
    {
      name: 'Clinical Drug Development',
      category: 'Job Assistance',
      description: 'Build a successful career in global clinical research with Academically Executive Programme in Clinical Drug Development. Designed for doctors, pharmacists, dentists, nurses, allied health professionals, and life science graduates, this 4-month online programme delivers industry-focused training to become medical reviewer, medical advisor, medical writer, regulatory affairs, clinical research associate, clinical research coordinator and more. Learn from industry experts through real-world case studies, clinical trial simulations, capstone projects, and hands-on assignments that mirror pharmaceutical industry workflows. Develop job-ready skills in drug development, safety reporting, regulatory compliance, and scientific communication while benefiting from 1:1 personalised mentorship, interview preparation, career guidance, and placement support. Gain the confidence to pursue high paying job opportunities across leading pharmaceutical companies, CROs, and biotech organisations in India and worldwide.',
      brochure: '/CourseImage/Clinical-Drug-Development.png',
      audfees: '2400 AUD',
      inrfees: '1,50,000 INR',
      duration: '4 Months',
      brochureLink: 'https://drive.google.com/file/d/1UC8UM-thJ2ejYzWZ_3RC_kCJKlBjWfbO/view?usp=sharing',
      students: '600+',
      location: 'India',
      courseImage: 'https://assets.academically.com/course/6HH1R0honlPjXvd2eSMeIXlo42F7hE2jyFUxhJuT.jpg',
    },
    {
      name: 'Medical Affairs',
      category: 'Job Assistance',
      description: 'Build a successful career in the pharmaceutical industry with Academically Executive Programme in Medical Affairs. Designed for doctors, pharmacists, dentists, life science graduates, and PhD holders, this 4-month online course offers industry-focused training, practical capstone projects, expert mentorship, and dedicated job assistance. Learn medical affairs, KOL engagement, scientific communication, clinical research, publication strategy, and evidence generation while developing skills that employers value. With interview preparation, career guidance, and placement support, the programme helps you confidently step into Medical Affairs field, getting high paying MSL job opportunities across leading pharmaceutical and healthcare organisations.',
      brochure: '/CourseImage/MA.png',
      audfees: '3445 AUD',
      inrfees: '2,32,000 INR including GST',
      duration: '4-5 Months',
      brochureLink: 'https://drive.google.com/file/d/1VfibdCFribwLdQWIHnC6DjFJRTM8OxfC/view?usp=sharing',
      students: '500+',
      location: 'India',
      courseImage: 'https://assets.academically.com/course/6HH1R0honlPjXvd2eSMeIXlo42F7hE2jyFUxhJuT.jpg',
    }
  ],

  'Other Professionals': [
    {
      name: 'DOH Exam Preparation Course',
      category: 'Healthcare Professionals',
      description: 'Ace the Department of Health (DOH) Exam on your first try with our comprehensive courses for Doctors, Dentists, Nurses, Pharmacists, and Lab Technicians. Make your dream career in Abu Dhabi with us.',
      brochure: '/CourseImage/DOH Exam Course.svg',
      audfees: '637 AUD',
      inrfees: '35,000 INR',
      duration: '6 Months',
      brochureLink: '',
      students: '1500+',
      location: 'Global',
      courseImage: 'https://assets.academically.com/course/EvRS0d9tDPit7SfgfCO2iV9xlVojGyn1ibec0S2d.jpg',
      link: 'https://youtu.be/1sdqo4e97HE'
    }
  ]
};

// Reads ?filter= from the URL. Kept in its own component behind <Suspense> so that
// useSearchParams() does not stop the whole course grid from rendering on the server.
const FilterUrlSync = ({ onFilterChange }) => {
  const filterFromUrl = useSearchParams().get("filter");

  useEffect(() => {
    onFilterChange(filterFromUrl || "All");
  }, [filterFromUrl, onFilterChange]);

  return null;
};

const Filter = ({
  initialShowFees = true,
  initialCourses = null,
  hasServerData = false,
}) => {
  const params = useParams();
  const name = decodeURIComponent(params.name || "");
  const [apiCourses, setApiCourses] = useState(hasServerData ? initialCourses : null);
  const [loading, setLoading] = useState(!hasServerData);
  const [fetchFailed, setFetchFailed] = useState(false);
  const [showFees, setShowFees] = useState(initialShowFees);

  useEffect(() => {
    setShowFees(initialShowFees);
    if (hasServerData) {
      setApiCourses(initialCourses);
      setLoading(false);
      setFetchFailed(false);
    }
  }, [initialShowFees, initialCourses, hasServerData]);

  useEffect(() => {
    if (hasServerData) {
      return;
    }

    let active = true;
    const fetchCategoryBrochures = async () => {
      setLoading(true);
      try {
        const settingsPromise = fetch("/api/settings", { cache: "no-store" });
        const brochuresPromise = name
          ? fetch(`/api/brochures?category=${encodeURIComponent(name)}`, { cache: "no-store" })
          : Promise.resolve(null);

        const [settingsRes, brochuresRes] = await Promise.all([
          settingsPromise,
          brochuresPromise,
        ]);

        let currentShowFees = initialShowFees;
        if (settingsRes?.ok) {
          const settingsData = await settingsRes.json();
          if (typeof settingsData?.showFees === "boolean") {
            currentShowFees = settingsData.showFees;
            if (active) setShowFees(currentShowFees);
          }
        }

        if (brochuresRes?.ok) {
          const list = await brochuresRes.json();
          if (Array.isArray(list) && active) {
            const formatted = list.map((item) => ({
              ...item,
              brochure: formatS3Url(item.brochure),
              fees: currentShowFees ? (item.audfees || item.inrfees || "Contact for fees") : "",
            }));
            setApiCourses(formatted);
            setFetchFailed(false);
          }
        } else if (brochuresRes && !hasServerData && active) {
          setFetchFailed(true);
        }
      } catch (err) {
        console.error("Failed to fetch brochures for category:", err);
        if (!hasServerData && active) {
          setFetchFailed(true);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    fetchCategoryBrochures();
    return () => {
      active = false;
    };
  }, [name, hasServerData, initialShowFees]);

  const fallbackCourses = coursesObject[name] || [];
  const courses = apiCourses !== null ? apiCourses : fetchFailed ? fallbackCourses : [];
  const router = useRouter();
  const pathname = usePathname();
  // Starts at "All" so the course grid can be rendered on the server and cached;
  // <FilterUrlSync> applies ?filter= from the URL once the page is in the browser.
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Location chips come from the courses actually in this category, most common first.
  const locationCounts = courses.reduce((acc, course) => {
    const location = (course.location || "").trim();
    if (location) acc[location] = (acc[location] || 0) + 1;
    return acc;
  }, {});
  const locations = Object.keys(locationCounts).sort(
    (a, b) => locationCounts[b] - locationCounts[a] || a.localeCompare(b)
  );
  const activeFilter = locations.some((l) => l.toLowerCase() === selectedFilter.toLowerCase())
    ? selectedFilter
    : "All";

  const query = searchQuery.trim().toLowerCase();
  const filteredCourses = courses.filter((course) => {
    const matchesLocation =
      activeFilter === "All" ||
      (course.location || "").toLowerCase() === activeFilter.toLowerCase();
    const matchesSearch =
      !query ||
      (course.name || "").toLowerCase().includes(query) ||
      (course.description || "").toLowerCase().includes(query);
    return matchesLocation && matchesSearch;
  });

  const handleFilterClick = (filterName) => {
    setSelectedFilter(filterName);

    const newSearchParams = new URLSearchParams(window.location.search);
    if (filterName !== "All") {
      newSearchParams.set("filter", filterName);
    } else {
      newSearchParams.delete("filter");
    }

    const queryString = newSearchParams.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
  };

  const clearFilters = () => {
    setSearchQuery("");
    handleFilterClick("All");
  };

  const title = name || "All";
  const isCareerCategory = title.toLowerCase() === "job assistance";

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-[#F0FDFB]/70 via-[#F8FAFC] to-[#F8FAFC] px-4 pb-20 pt-24 text-slate-900 sm:px-8 sm:pt-28 lg:px-12"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      <Suspense fallback={null}>
        <FilterUrlSync onFilterChange={setSelectedFilter} />
      </Suspense>

      <div className="mx-auto max-w-7xl">
        {/* Hero */}
        <section className="pt-2 sm:pt-4">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm font-medium text-slate-500">
            <Link href="/" className="transition-colors hover:text-[#00A88F]">
              Our Courses
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-300" aria-hidden="true" />
            <span className="text-slate-800">{title}</span>
          </nav>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#00D9B7]/40 bg-[#E6F8F5] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#00A88F]">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>{title} Programs</span>
          </div>

          <h1 className="mb-4 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#0F172A] sm:text-5xl">
            {title}
            <br />
            <span className="bg-gradient-to-r from-[#00D9B7] via-[#00C4A7] to-[#00A88F] bg-clip-text text-transparent">
              {isCareerCategory ? "Career Programs." : "Licensing Courses."}
            </span>
          </h1>

          <p className="mb-6 max-w-xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
            {isCareerCategory
              ? "Industry-focused training and placement support to move into your next healthcare role."
              : "Prepare for your licensing exam, register with the regulator and start practising abroad, with expert-led online coaching."}
          </p>

          {!loading && courses.length > 0 && (
            <div className="flex max-w-3xl flex-wrap items-center gap-3 border-t border-slate-200/80 pt-4 text-xs font-semibold text-slate-600 sm:gap-4 sm:text-sm">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#00D9B7]" aria-hidden="true" />
                <span>
                  <strong className="font-bold text-slate-900">{courses.length}</strong>{" "}
                  {courses.length === 1 ? "course" : "courses"}
                </span>
              </div>
              {locations.length > 0 && (
                <>
                  <span className="font-bold text-slate-300">•</span>
                  <div className="flex items-center gap-2">
                    <Globe2 className="h-4 w-4 text-[#00D9B7]" aria-hidden="true" />
                    <span>
                      <strong className="font-bold text-slate-900">{locations.length}</strong>{" "}
                      {locations.length === 1 ? "destination" : "destinations"}
                    </span>
                  </div>
                </>
              )}
              <span className="font-bold text-slate-300">•</span>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[#00D9B7]" aria-hidden="true" />
                <span>
                  <strong className="font-bold text-slate-900">500+</strong> professionals trained
                </span>
              </div>
            </div>
          )}
        </section>

        {loading ? (
          <CourseGridSkeleton />
        ) : courses.length === 0 ? (
          <div className="mt-12 flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center shadow-sm">
            <h2 className="text-lg font-bold text-[#0F172A]">New programs coming soon</h2>
            <p className="mt-2 max-w-sm text-sm text-slate-500">
              There are no published courses in this category right now. Please check back soon.
            </p>
            <Link
              href="/"
              className="mt-6 flex items-center gap-2 rounded-xl bg-[#00D9B7] px-6 py-3 text-sm font-bold text-[#030A21] shadow-md shadow-[#00D9B7]/25 transition-all hover:-translate-y-0.5 hover:bg-[#00C4A7]"
            >
              Browse all categories
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <>
            {/* Toolbar */}
            <div className="mt-10 flex flex-col gap-4 sm:mt-12 lg:flex-row lg:items-center lg:justify-between">
              {locations.length > 1 ? (
                <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
                  <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap" role="group" aria-label="Filter by location">
                    {["All", ...locations].map((location) => {
                      const isActive = activeFilter === location;
                      const count = location === "All" ? courses.length : locationCounts[location];
                      return (
                        <button
                          key={location}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => handleFilterClick(location)}
                          className={`inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                            isActive
                              ? "border-[#00D9B7] bg-[#00D9B7] text-[#030A21] shadow-md shadow-[#00D9B7]/25"
                              : "border-slate-200 bg-white text-slate-600 hover:border-[#00D9B7]/60 hover:text-[#00A88F]"
                          }`}
                        >
                          {location === "All" ? "All Locations" : location}
                          <span
                            className={`rounded-md px-1.5 text-xs ${
                              isActive ? "bg-[#030A21]/10 text-[#030A21]" : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div />
              )}
              <SearchBar value={searchQuery} onSearch={setSearchQuery} />
            </div>

            {filteredCourses.length > 0 ? (
              <CourseList courses={filteredCourses} showFees={showFees} />
            ) : (
              <div className="mt-8 flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
                <h2 className="text-base font-bold text-[#0F172A]">No courses match your search</h2>
                <p className="mt-2 text-sm text-slate-500">Try a different keyword or location.</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 cursor-pointer rounded-xl border-2 border-[#00D9B7] px-5 py-2 text-sm font-bold text-[#00A88F] transition-all hover:bg-[#00D9B7]/10"
                >
                  Clear filters
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
};

const CourseGridSkeleton = () => (
  <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-hidden="true">
    {Array.from({ length: 8 }).map((_, i) => (
      <div
        key={i}
        className="overflow-hidden rounded-2xl border border-slate-700/50 bg-gradient-to-br from-[#16273D] via-[#121F33] to-[#0E1726]"
      >
        <div className="aspect-[3/2] animate-pulse bg-white/5" />
        <div className="space-y-3 p-5">
          <div className="h-4 w-1/3 animate-pulse rounded-full bg-white/10" />
          <div className="h-4 w-4/5 animate-pulse rounded bg-white/10" />
          <div className="h-3 w-2/5 animate-pulse rounded bg-white/10" />
        </div>
        <div className="h-11 border-t border-slate-800/80 bg-[#0A111C]/90" />
      </div>
    ))}
  </div>
);

export default Filter;
