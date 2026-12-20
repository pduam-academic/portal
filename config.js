/**
 * PDUAM Academic Portal & Office Suite — Central Configuration
 * Edit ONLY this file to change your Web App URL, branding, departments,
 * banner text, public cards, or plug-in tool cards.
 */
window.APP_CONFIG = {
  // Paste your deployed Apps Script Web App URL (ends with /exec)
  API_URL: 'https://script.google.com/macros/s/AKfycbwSx09t0_E-sNm0YDJdCtKR-9-B3KA7LuZ8jP255yOSjrFBe5XqrRmyLTVS8Y9W3VxU/exec',

  // Institutional Branding
  COLLEGE_NAME: 'Pandit Deendayal Upadhyaya Adarsha Mahavidyalaya',
  COLLEGE_SHORT: 'PDUAM, Amjonga',
  COLLEGE_SUBTITLE: 'Amjonga, Goalpara, Assam · Affiliated to Gauhati University',
  PUBLIC_SITE_TITLE: 'PDUAM Academic Portal',
  OFFICE_TITLE: 'PDUAM Office Suite',
  GU_NOTICES_URL: 'https://sites.google.com/a/gauhati.ac.in/notifications/college/examination',

  // Local image paths (stored in assets/ to avoid CORS issues in jsPDF)
  COLLEGE_LOGO: 'assets/college_logo.png',
  GU_LOGO: 'assets/gu_logo.png',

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
      title: 'Class Routine',
      subtitle: 'Filtered semester & department schedules with PDF download',
      href: 'public/class-routine.html',
      icon: 'calendar'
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

  // Permission Tags Catalog (used by Admin Settings checkboxes in Step 3)
  PERMISSIONS_CATALOG: [
    { tag: 'SUBMIT_EXAMINER', label: 'Submit Examiners', group: 'Examinations' },
    { tag: 'DOWNLOAD_FOIL', label: 'Download Marks Foils', group: 'Examinations' },
    { tag: 'DOWNLOAD_TOPSHEET', label: 'Download Top Sheets', group: 'Examinations' },
    { tag: 'DOWNLOAD_DISPATCH', label: 'Download Dispatch Registers', group: 'Examinations' },
    { tag: 'DOWNLOAD_LETTER', label: 'Download Appointment Letters', group: 'Examinations' },
    { tag: 'DOWNLOAD_EXAM_DOCS', label: 'Internal, Final & Zone Docs', group: 'Examinations' }
    // Future modules: add a tag here (e.g., { tag: 'ACADEMIC_FEEDBACK', label: 'Academic Feedback', group: 'Academic' })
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
    'Zoology'
    // Add your remaining college departments here
  ],

  // Top-level Office Suite Dashboard Cards (shown after login on portal.html)
  OFFICE_MODULES: [
    {
      id: 'examinations',
      title: 'Examinations',
      subtitle: 'Marks foils, top sheets, dispatch registers, letters & examiner nominations',
      href: 'tools/examinations.html',
      icon: 'exam',
      adminOnly: false,
      anyPermissions: [
        'SUBMIT_EXAMINER',
        'DOWNLOAD_FOIL',
        'DOWNLOAD_TOPSHEET',
        'DOWNLOAD_DISPATCH',
        'DOWNLOAD_LETTER',
        'DOWNLOAD_EXAM_DOCS'
      ]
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
    // Plug in future Office Suite modules below:
    // {
    //   id: 'feedback',
    //   title: 'Academic Feedback',
    //   subtitle: 'Department feedback collection & summaries',
    //   href: 'tools/academic-feedback.html',
    //   icon: 'clipboard',
    //   adminOnly: false,
    //   anyPermissions: ['ACADEMIC_FEEDBACK']
    // }
  ],

  // Sub-tools displayed inside tools/examinations.html (filtered by permission tag)
  EXAM_TOOLS: [
    {
      id: 'submit-examiner',
      title: 'Submit Examiners',
      subtitle: 'Nominate external/internal practical examiners & optional scan upload',
      href: 'submit-examiner.html',
      icon: 'users',
      permission: 'SUBMIT_EXAMINER',
      status: 'Upcoming'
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
      id: 'top-sheet',
      title: 'Top Sheets',
      subtitle: 'Form No. 10 & lateral-entry top sheets generated in-browser',
      href: 'top-sheet.html',
      icon: 'layers',
      permission: 'DOWNLOAD_TOPSHEET',
      status: 'Upcoming'
    },
    {
      id: 'dispatch-register',
      title: 'Dispatch Registers',
      subtitle: 'Packet & answer script dispatch registers (PDF)',
      href: 'dispatch-register.html',
      icon: 'list',
      permission: 'DOWNLOAD_DISPATCH',
      status: 'Upcoming'
    },
    {
      id: 'appointment-letter',
      title: 'Appointment Letters',
      subtitle: 'Practical examiner appointment letters (direct PC download)',
      href: 'appointment-letter.html',
      icon: 'mail',
      permission: 'DOWNLOAD_LETTER',
      status: 'Upcoming'
    },
    {
      id: 'exam-docs',
      title: 'Internal, Final & Zone Docs',
      subtitle: 'Common examination circulars, Zone formats & reference sheets',
      href: 'exam-docs.html',
      icon: 'folder',
      permission: 'DOWNLOAD_EXAM_DOCS',
      status: 'Upcoming'
    }
  ]
};
