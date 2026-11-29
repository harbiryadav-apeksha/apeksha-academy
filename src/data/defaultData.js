// Each theme: primary (buttons, header highlights), secondary (gold highlights, badges),
// their light tints (soft backgrounds) and the website font.
export const THEME_PRESETS = [
  {
    id: 'playful-sunshine',
    name: 'Playful Sunshine (Recommended for Play School + Academy)',
    primary: '#2563EB',        // Royal Blue
    primaryLight: '#EFF6FF',
    secondary: '#F59E0B',      // Bright Golden Yellow
    secondaryLight: '#FEF3C7',
    font: 'Plus Jakarta Sans',
    badge: 'Vibrant & Welcoming'
  },
  {
    id: 'royal-scholar',
    name: 'Royal Scholar (Prestigious Academic Look)',
    primary: '#1E3A8A',        // Deep Navy
    primaryLight: '#EEF2FF',
    secondary: '#D97706',      // Warm Amber
    secondaryLight: '#FFFBEB',
    font: 'Outfit',
    badge: 'Prestigious & Classic'
  },
  {
    id: 'emerald-growth',
    name: 'Emerald Growth (Fresh & Smart)',
    primary: '#059669',        // Emerald Green
    primaryLight: '#ECFDF5',
    secondary: '#F59E0B',      // Warm Gold
    secondaryLight: '#FEF3C7',
    font: 'Plus Jakarta Sans',
    badge: 'Fresh & Educational'
  },
  {
    id: 'candy-bloom',
    name: 'Candy Fun (Super Kid-Friendly)',
    primary: '#7C3AED',        // Deep Purple
    primaryLight: '#F5F3FF',
    secondary: '#F43F5E',      // Coral Rose
    secondaryLight: '#FFE4E6',
    font: 'Fredoka',
    badge: 'Playful & Creative'
  },
  {
    id: 'oceanic-steam',
    name: 'Oceanic Tech (Modern & Bright)',
    primary: '#0284C7',        // Ocean Blue
    primaryLight: '#F0F9FF',
    secondary: '#EA580C',      // Orange
    secondaryLight: '#FFF7ED',
    font: 'Outfit',
    badge: 'Modern & Dynamic'
  }
];

export const INITIAL_DATA = {
  theme: THEME_PRESETS[0],
  siteConfig: {
    schoolName: 'Apeksha Academy',
    tagline: 'Where Little Steps Turn Into Giant Leaps',
    logoUrl: '', // empty means use the default SVG emblem
    phone: '+91 98765 43210',
    whatsapp: '919876543210',
    email: 'info@apekshaacademy.com',
    address: 'Near Gandhi Chowk, Main Market Road, City Center',
    openingHours: 'Mon - Sat: 8:00 AM - 7:30 PM',
    announcementText: '🎉 Admissions Open for 2026-27 Session! Special Early Bird Discount for Play School & Board Exam Batches! 📞 Call us today for a free demo class!',
    showAnnouncement: true,

    // Play School Section Headings
    playSchoolHeading: 'Little Stars Play School',
    playSchoolSubheading: 'Nurturing curiosity, joy, and strong foundations with play-way learning, safe environment, and caring teachers.',

    // Academy Section Headings
    academyHeading: 'Excellence Academy (Class 1st to 12th)',
    academySubheading: 'Concept-oriented coaching, individual attention, weekly testing, and top board exam results for school students.',

    // Director & Teachers Section Headings
    facultyHeading: 'Meet Our Director & Teachers',
    facultySubheading: 'Caring, qualified educators who know every child by name and guide them at every step.',

    // Statistics
    stats: [
      { label: 'Happy Students', value: '1,200+' },
      { label: 'Board Top Scorers', value: '98%+' },
      { label: 'Experienced Teachers', value: '15+' },
      { label: 'Years of Excellence', value: '8+' }
    ]
  },
  banners: [
    {
      id: 'banner-1',
      badge: '🧸 Admissions Open 2026-27',
      title: 'Welcome to Apeksha Play School',
      subtitle: 'Activity-based learning, cognitive development, safe AC classrooms & child-friendly joy zone for toddlers (Age 2-5).',
      ctaText: 'Enroll Your Child',
      ctaLink: '#admission-form',
      secondaryCtaText: 'Explore Playgroup',
      secondaryCtaLink: '#playschool',
      imageUrl: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1200&q=80',
      active: true,
      category: 'playschool'
    },
    {
      id: 'banner-2',
      badge: '🎓 Class 1st to 12th Coaching',
      title: 'Master Board Exams & School Concepts',
      subtitle: 'Expert faculty for Mathematics, Science, Commerce & Humanities. Small batches with guaranteed personal attention.',
      ctaText: 'Book Free Demo Class',
      ctaLink: '#admission-form',
      secondaryCtaText: 'View Batches',
      secondaryCtaLink: '#academy',
      imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
      active: true,
      category: 'academy'
    },
    {
      id: 'banner-3',
      badge: '🌟 Special Foundation Batch',
      title: 'Strengthen Math & Science for Class 9th & 10th',
      subtitle: 'Comprehensive syllabus coverage, NCERT solutions, chapter-wise test series & regular parent-teacher meetings.',
      ctaText: 'Join New Batch',
      ctaLink: '#admission-form',
      secondaryCtaText: 'Call Now',
      secondaryCtaLink: 'tel:+919876543210',
      imageUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=80',
      active: true,
      category: 'academy'
    }
  ],
  courses: [
    // Play School Wings
    {
      id: 'c-ps-1',
      category: 'playschool',
      categoryLabel: 'Play School',
      title: 'Playgroup (Toddler Explorers)',
      ageOrClass: 'Age: 2 – 3 Years',
      timing: '9:00 AM – 12:00 PM',
      description: 'Sensory activities, storytelling, music, rhyme time, and social bonding in a gentle, caring environment.',
      features: ['Sensory Play Toys', 'Motor Skill Development', 'Nutritious Snack Time', 'CCTV Classroom Access'],
      badge: 'Fun Learning',
      imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
      active: true
    },
    {
      id: 'c-ps-2',
      category: 'playschool',
      categoryLabel: 'Play School',
      title: 'Nursery Wing (Little Scholars)',
      ageOrClass: 'Age: 3 – 4 Years',
      timing: '9:00 AM – 12:30 PM',
      description: 'Phonics introduction, alphabet recognition, counting fun, colours, and creative painting.',
      features: ['Phonics & Pre-Writing', 'Colour & Shape Discovery', 'Stage & Confidence Building', 'Safe Play Area'],
      badge: 'Most Popular',
      imageUrl: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80',
      active: true
    },
    {
      id: 'c-ps-3',
      category: 'playschool',
      categoryLabel: 'Play School',
      title: 'Kindergarten (LKG & UKG)',
      ageOrClass: 'Age: 4 – 5.5 Years',
      timing: '8:30 AM – 1:00 PM',
      description: 'Complete school-readiness program. Reading simple words, basic addition, Hindi/English poems, and general awareness.',
      features: ['Fluent English Reading', 'Elementary Maths & Logic', 'Public Speaking & Recitation', 'Interactive Smart Classes'],
      badge: 'School Readiness',
      imageUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80',
      active: true
    },
    {
      id: 'c-ps-4',
      category: 'playschool',
      categoryLabel: 'Daycare & Activity',
      title: 'Daycare & Evening Hobby Club',
      ageOrClass: 'Age: 2 – 8 Years',
      timing: '1:00 PM – 6:30 PM',
      description: 'Loving daycare support for working parents with clean resting beds, healthy snacks, homework assistance, and arts & crafts.',
      features: ['Hygienic Nap Beds', 'Homework Assistance', 'Drawing & Crafting', 'Attentive Caretakers'],
      badge: 'For Working Parents',
      imageUrl: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=600&q=80',
      active: true
    },

    // Academy Wings (Class 1 to 12)
    {
      id: 'c-ac-1',
      category: 'academy',
      subCategory: 'primary',
      categoryLabel: 'Class 1st to 5th',
      title: 'Primary Foundation Wing (Class 1–5)',
      ageOrClass: 'Class 1st to 5th (All Subjects)',
      timing: '3:30 PM – 5:30 PM',
      description: 'Complete school syllabus coverage for Maths, English, Science, EVS, and Hindi. Focus on strong handwriting and mental math.',
      features: ['All School Subjects', 'Vedic & Speed Math Tricks', 'English Phonics & Grammar', 'Daily Homework Support'],
      badge: 'Solid Base',
      imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
      active: true
    },
    {
      id: 'c-ac-2',
      category: 'academy',
      subCategory: 'middle',
      categoryLabel: 'Class 6th to 8th',
      title: 'Middle School Mastery (Class 6–8)',
      ageOrClass: 'Class 6th to 8th',
      timing: '4:00 PM – 6:30 PM',
      description: 'Strengthening scientific aptitude, algebraic foundations, and analytical reasoning to prepare students early for competitive exams.',
      features: ['Maths, Science & English', 'Olympiad Orientation', 'Chapter-wise Quizzes', 'Doubt Clearing Sessions'],
      badge: 'Concept Builder',
      imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80',
      active: true
    },
    {
      id: 'c-ac-3',
      category: 'academy',
      subCategory: 'secondary',
      categoryLabel: 'Class 9th & 10th (Boards)',
      title: 'Target 95%+ Board Exam Wing (9th & 10th)',
      ageOrClass: 'Class 9th & 10th (CBSE / State Boards)',
      timing: '5:00 PM – 7:30 PM',
      description: 'Specialised coaching for Science, Mathematics, Social Studies, and English. Extensive question bank practice, NCERT line-by-line, and pre-board mocks.',
      features: ['Previous 10 Years Question Bank', 'Sunday Test Series with Analysis', 'One-on-One Mentorship', 'Board Exam Presentation Tips'],
      badge: '⭐ Toppers Choice',
      imageUrl: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=600&q=80',
      active: true
    },
    {
      id: 'c-ac-4',
      category: 'academy',
      subCategory: 'senior',
      categoryLabel: 'Class 11th & 12th (Science)',
      title: 'Senior Science Stream (Class 11–12)',
      ageOrClass: 'PCM / PCB (Physics, Chemistry, Maths, Bio)',
      timing: '4:30 PM – 7:30 PM',
      description: 'In-depth conceptual study for Board Exams along with foundational problem-solving for NEET and JEE entrance examinations.',
      features: ['Physics, Chemistry, Maths, Biology', 'Formula Booklets & Mind Maps', 'Lab & Practical Assistance', 'Detailed Performance Reports'],
      badge: 'High Impact',
      imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
      active: true
    },
    {
      id: 'c-ac-5',
      category: 'academy',
      subCategory: 'senior',
      categoryLabel: 'Class 11th & 12th (Commerce & Arts)',
      title: 'Senior Commerce & Arts Wing (Class 11–12)',
      ageOrClass: 'Accountancy, Economics, BST, English',
      timing: '3:00 PM – 6:00 PM',
      description: 'Practical accountancy problem solving, economic models, business case studies, and scoring strategies for boards and CUET.',
      features: ['Accountancy & Business Studies', 'Macro & Micro Economics', 'CUET Foundation Prep', 'Weekly Answer Writing Practice'],
      badge: 'Career Ready',
      imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80',
      active: true
    }
  ],
  facilities: [
    {
      id: 'f-1',
      title: 'Safe & CCTV Monitored',
      description: '24x7 CCTV coverage throughout classrooms, corridors, and play zones for 100% child safety.',
      icon: 'ShieldCheck'
    },
    {
      id: 'f-2',
      title: 'AC Classrooms & Toys',
      description: 'Fully air-conditioned, sanitized, cheerful rooms equipped with Montessori toys and learning kits.',
      icon: 'Sparkles'
    },
    {
      id: 'f-3',
      title: 'Small Batch Sizes',
      description: 'Maximum 15-20 students per batch ensuring every single child gets personalised attention from teachers.',
      icon: 'Users'
    },
    {
      id: 'f-4',
      title: 'Weekly Tests & Progress Reports',
      description: 'Regular feedback to parents via WhatsApp and monthly parent-teacher meetings for continuous growth.',
      icon: 'FileCheck'
    },
    {
      id: 'f-5',
      title: 'Transport Facility',
      description: 'Reliable, safe van/cab transport service available across major local colony routes.',
      icon: 'Bus'
    },
    {
      id: 'f-6',
      title: 'Expert & Caring Faculty',
      description: 'Trained educators for toddlers and subject specialists (M.Sc / B.Ed) for senior coaching classes.',
      icon: 'GraduationCap'
    }
  ],
  // Placeholder profiles: the teacher replaces names, photos and details from the Admin Panel.
  // `featured: true` shows the person as the large Director card with their message.
  faculty: [
    {
      id: 'fac-1',
      name: 'Director Name',
      role: 'Founder & Director',
      qualification: 'M.A., B.Ed.',
      experience: '15+ Years in Education',
      bio: 'At Apeksha Academy, every child is treated as our own. Our aim is to give little ones a joyful start in play school and to help older students build strong concepts, confidence and good values. We keep batches small so that every student gets personal attention, and we stay in regular touch with parents about their child\'s progress.',
      photoUrl: '',
      featured: true,
      active: true
    },
    {
      id: 'fac-2',
      name: 'Teacher Name',
      role: 'Play School Coordinator',
      qualification: 'NTT, B.A.',
      experience: '8+ Years',
      bio: 'Leads our playgroup, nursery and KG classes with activity-based learning, phonics, rhymes and lots of care.',
      photoUrl: '',
      featured: false,
      active: true
    },
    {
      id: 'fac-3',
      name: 'Teacher Name',
      role: 'Mathematics & Science Faculty',
      qualification: 'M.Sc., B.Ed.',
      experience: '10+ Years',
      bio: 'Teaches Maths and Science for Class 6th to 12th with concept clarity, regular tests and board exam practice.',
      photoUrl: '',
      featured: false,
      active: true
    },
    {
      id: 'fac-4',
      name: 'Teacher Name',
      role: 'English & Social Studies Faculty',
      qualification: 'M.A. (English), B.Ed.',
      experience: '7+ Years',
      bio: 'Focuses on grammar, writing skills, spoken English and scoring answer-writing for school and board exams.',
      photoUrl: '',
      featured: false,
      active: true
    }
  ],

  // Real enquiries are loaded from Firestore for the logged-in teacher only
  leads: []
};
