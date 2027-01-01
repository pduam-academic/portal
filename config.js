/**
 * PDUAM Academic Portal & Office Suite — Central Configuration
 * Edit ONLY this file to change your Web App URL, branding, departments,
 * banner text, public cards, or plug-in tool cards.
 */
window.APP_CONFIG = {
  // Paste your deployed Apps Script Web App URL (ends with /exec)
  API_URL: 'https://script.google.com/macros/s/AKfycbwSx09t0_E-sNm0YDJdCtKR-9-B3KA7LuZ8jP255yOSjrFBe5XqrRmyLTVS8Y9W3VxU/exec',
  
//  LEAVE_API_URL: 'https://script.google.com/macros/s/AKfycbwO1UFIsl9H4dN9KvEFDaHKGYuc39N7cHnPKQfrLDe9kgpK-xkwEp_c40gjbxsyNqpVFw/exec',
  
  STUDENT_API_URL: 'https://script.google.com/macros/s/AKfycbyiPeXrHiNGfTAxulHfLUedUaCAP3bJ-gPHMqxvW_v5Mts-XPFZAYTqEP49a7fSUEDX/exec',
  LETTER_API_URL: 'https://script.google.com/macros/s/AKfycbxaParTuRIUJ4wWG2fuw6w23wsUPd7PtD0MPjFQdjFFkXobuntYccM6Flez1CfAKqA_6w/exec',
  ROUTINE_API_URL: 'https://script.google.com/macros/s/AKfycbzs9E65klRcIRAFNeShz084lQ7KUJelhfnI37ryUAcc0urfVPf_HQtSIhWqkbM2-Mtl/exec',
  MARKS_API_URL: 'https://script.google.com/macros/s/AKfycbzUuFdvg7A-fhS6tvVy5svyUZsW-cFqYZAjCdvxDHjl-CHvVp9zs7dQMzRDX9xKoUNU/exec',

  // Institutional Branding
  COLLEGE_NAME: 'Pandit Deendayal Upadhyaya Adarsha Mahavidyalaya',
  COLLEGE_SHORT: 'PDUAM, Amjonga',
  COLLEGE_SUBTITLE: 'Amjonga, Goalpara, Assam · Affiliated to Gauhati University',
  PUBLIC_SITE_TITLE: 'PDUAM Academic Portal',
  OFFICE_TITLE: 'PDUAM Office Suite',
  GU_NOTICES_URL: 'https://sites.google.com/a/gauhati.ac.in/notifications/college/examination',
  HS_SYLLABUS_URL: 'https://ahsec.assam.gov.in/all_syllabus_XI_XII/',
  FYUGP_SYLLABUS_URL: 'https://gauhati.ac.in/syllabus/',

  // Local image paths (stored in assets/ to avoid CORS issues in jsPDF)
  COLLEGE_LOGO: 'assets/college_logo.png',
  GU_LOGO: 'assets/gu_logo.png',
  GOVT_LOGO: 'assets/govt_logo.png',

  // Optional slim pale-yellow highlight bar on index.html (set enabled: false to hide)
  PUBLIC_BANNER: {
    enabled: false,
    icon: 'file',
    label: 'CL Form & GU Holiday List',
    hint: 'Tap to open Downloads',
    href: 'public/downloads.html'
  },

  // Public 2x2 Grid (PDUAM Academic Portal)
  PUBLIC_CARDS: [
    {
  title: "Class Routine",
  subtitle: "View Odd & Even semester timetables, room allocations & print schedules.",
  href: "tools/routine.html?mode=public",
  icon: "calendar"
},
    {
      title: 'Notices',
      subtitle: 'College notices and a direct link to GU notices',
      href: 'public/notices.html',
      icon: 'megaphone'
    },
    {
      title: 'Curriculum',
      subtitle: 'FYUGP & HS syllabus and course documents',
      href: 'public/curriculum.html',
      icon: 'book'
    },
    {
      title: 'Downloads',
      subtitle: 'GU Holiday List, CL Form & one-time reference documents',
      href: 'public/downloads.html',
      icon: 'download'
    }
  ],

  // Permission Tags Catalog (used by Admin Settings checkboxes)
  PERMISSIONS_CATALOG: [
    { tag: 'VIEW_DUTY', label: 'View Exam Duties & Exchanges', group: 'Examinations' },
    { tag: 'SUBMIT_EXAMINER', label: 'Submit Practical Examiners', group: 'Examinations' },
    { tag: 'SUBMIT_QP', label: 'Confidential Docs (Common Papers, QPs & Marks Foils)', group: 'Examinations' },
    { tag: 'DOWNLOAD_FOIL', label: 'Download Marks Foils & Practical Attendance', group: 'Examinations' }
  ],

  // Editable department list used in Admin Settings & dropdowns
  DEPARTMENTS: [
    'ALL',
    'Assamese',
    'Bodo',
    'Botany',
    'Chemistry',
    'Computer Science',
    'Economics',
    'Education',
    'English',
    'History',
    'Mathematics',
    'Physics',
    'Political Science',
    'Sociology',
    'Zoology',
    'Library'
  ],

  // Top-level Office Suite Dashboard Cards (shown after login on portal.html)
  OFFICE_MODULES: [
    {
      id: 'examinations',
      title: 'Examinations',
      subtitle: 'Marks foils, practical examiners, common course allotment, QPs & scanned foils',
      href: 'tools/examinations.html',
      icon: 'exam',
      adminOnly: false,
      anyPermissions: [
        'SUBMIT_EXAMINER',
        'SUBMIT_QP',
        'DOWNLOAD_FOIL'
      ]
    },
    {
      id: 'faculty-duties',
      title: 'My Exam Duties',
      subtitle: 'View approved invigilation & practical duties, request swaps & download letters',
      href: 'tools/faculty-duties.html',
      icon: 'clipboard',
      adminOnly: false,
      anyPermissions: ['VIEW_DUTY']
    },
    {
      id: 'exam-roster',
      title: 'Exam Routine & Roster',
      subtitle: 'Schedule exam shifts, auto-allocate invigilators, approve swaps & export PDFs',
      href: 'tools/admin-exam-roster.html',
      icon: 'calendar',
      adminOnly: true
    },
    {
      id: 'seat-plan',
      title: 'Seat Plan & Labels',
      subtitle: 'Column-wise room seat plans (Door Side), entrance notice & 4×4 desk labels',
      href: 'tools/admin-seat-plan.html',
      icon: 'layers',
      adminOnly: true
    },
    {
      id: 'script-dispatch',
      title: 'Top Sheet & Dispatch',
      subtitle: 'Form No. 10 top sheets, packet labels, script dispatch register & absentees',
      href: 'tools/admin-dispatch.html',
      icon: 'list',
      adminOnly: true
    },
    {
      id: 'attendance',
      title: 'Import Attendance',
      subtitle: 'Extract Samarth PDFs locally, verify/edit rows & manage saved data',
      href: 'tools/admin-attendance.html',
      icon: 'upload',
      adminOnly: true
    },
    {
      id: 'faculty',
      title: 'Faculty Directory',
      subtitle: 'Manage 40 teaching staff, invigilation pool & DOB login resets',
      href: 'tools/admin-faculty.html',
      icon: 'users',
      adminOnly: true
    },
    
   // {
   // id: 'leave-management',
  //  title: 'Employee Leave',
   // description: 'Apply for leave, assign reliever, HoD approvals, and download official Leave Form PDF.',
  //  href: 'tools/leave.html',
   // icon: 'calendar',
   // badge: 'Staff',
   // adminOnly: false,
 //   anyPermissions: ['VIEW_DUTY', 'SUBMIT_QP', 'SUBMIT_EXAMINER', 'DOWNLOAD_FOIL']
//  },

    {
      id: 'student-database',
      title: 'Student Database',
      subtitle: 'HoD student rosters, category stats, course assignment & student requests',
      href: 'tools/students-db.html',
      icon: 'users',
      adminOnly: false,
      anyPermissions: ['SUBMIT_EXAMINER', 'SUBMIT_QP', 'DOWNLOAD_FOIL']
    },
    {
  id: "class-routine",
  title: "Master Class Routine",
  subtitle: "Odd & Even timetables, clash-checked editor, paper counts & A4 print.",
  href: "tools/routine.html",
  icon: "calendar",
  adminOnly: true
},
    {
    id: 'letter-generator',
    title: 'Letters & Notices',
    description: 'Draft official Principal/VP letters & notices with auto memo numbers, dispatch registers, and A4 print preview.',
    href: 'tools/letter.html',
    icon: 'file-text',
    badge: 'Admin',
    adminOnly: true
  },
    {
      id: 'marks-entry',
      title: 'Exam Marks Entry',
      subtitle: 'Sessional, practical, common paper marks entry',
      href: 'tools/samarth-marks-entry.html',
      icon: 'file',
      adminOnly: true,
    
    },
    {
      id: 'public-uploads',
      title: 'Public Documents',
      subtitle: 'Upload & manage Downloads, Notices, Curriculum & Class Routines',
      href: 'tools/admin-uploads.html',
      icon: 'folder',
      adminOnly: true
    },
    {
      id: 'settings',
      title: 'Admin Settings',
      subtitle: 'Add users, assign permissions, reset passwords & edit global config',
      href: 'tools/admin-settings.html',
      icon: 'settings',
      adminOnly: true
    }
  ],

  // Sub-tools displayed inside tools/examinations.html (filtered by permission tag)
  EXAM_TOOLS: [
    {
      id: 'faculty-duties-sub',
      title: 'My Exam Duties & Exchanges',
      subtitle: 'Approved invigilation/practical duties, peer swaps & official appointment letters',
      href: 'faculty-duties.html',
      icon: 'clipboard',
      permission: 'VIEW_DUTY',
      status: 'Ready'
    },
    
    {
      id: 'marks-foil',
      title: 'Marks Foils & Practical Attendance',
      subtitle: 'Sessional, practical, common paper foils & compact practical attendance (PDF)',
      href: 'marks-foil.html',
      icon: 'file',
      permission: 'DOWNLOAD_FOIL',
      status: 'Ready'
    },
    
    {
      id: 'submit-examiner',
      title: 'Practical Examination & Examiners',
      subtitle: 'Nominate external/internal practical examiners & generate appointment letters',
      href: 'submit-examiner.html',
      icon: 'users',
      permission: 'SUBMIT_EXAMINER',
      status: 'Ready'
    },
    {
      id: 'submit-qp',
      title: 'Confidential Document Submission',
      subtitle: 'Common course allotment, question papers & scanned marks foils',
      href: 'submit-qp.html',
      icon: 'upload',
      permission: 'SUBMIT_QP',
      status: 'Ready'
    }
  ]
};
