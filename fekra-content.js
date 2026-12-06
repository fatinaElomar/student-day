/**
 * FEKRA – Learning & Technology Academy
 * Editable Content, Course Information, Placeholders & Bilingual Configuration (EN / AR)
 *
 * Replace any placeholder values below (marked with [Placeholder]) with official academy details.
 */
window.FEKRA_CONFIG = {
  // Configurable WhatsApp contact number (digits only with country code, e.g., '96170000000')
  // Leave as placeholder until official number is configured.
  whatsappNumber: '000000000000',
  whatsappPlaceholderMode: true,

  // Editable Contact & Location Placeholders (not invented)
  contact: {
    phoneDisplay: '[Phone Number Placeholder]',
    emailDisplay: '[Email Address Placeholder]',
    addressEn: '[Academy Street Address, City – Editable Placeholder]',
    addressAr: '[عنوان الأكاديمية التفصيلي، المدينة – قابل للتعديل]',
    hoursEn: '[Opening Hours Placeholder – e.g., Mon–Sat: HH:MM – HH:MM]',
    hoursAr: '[ساعات العمل – مثال: الإثنين–السبت: 00:00 – 00:00]',
    mapEmbedUrl: '', // Paste Google Maps iframe embed src URL when ready
    social: {
      instagram: '#contact',
      facebook: '#contact',
      linkedin: '#contact',
      youtube: '#contact'
    }
  },

  // Bilingual UI & Section Content
  translations: {
    en: {
      brandName: 'FEKRA',
      brandDescriptor: 'LEARNING & TECHNOLOGY ACADEMY',
      tagline: 'EVERY GREAT FUTURE STARTS WITH AN IDEA.',
      langToggle: 'العربية',

      // Navigation
      navHome: 'Home',
      navAbout: 'About',
      navPrograms: 'Programs',
      navAcademic: 'Academic Support',
      navSeasonal: 'Seasonal Programs',
      navContact: 'Contact',
      navTracker: 'Student Tracker',
      navRegister: 'Register Now',

      // Hero
      heroEyebrow: 'LEARNING & TECHNOLOGY ACADEMY',
      heroHeadline: 'Think. Learn. Create. Grow.',
      heroSupporting:
        'Discover a world of learning opportunities. From academic excellence to creative skills and digital innovation, FEKRA helps every learner unlock their potential.',
      heroExploreBtn: 'Explore Programs',
      heroRegisterBtn: 'Register Now',
      heroTaglineLabel: 'Every great future starts with an idea.',
      heroStat1Title: '4 Core Tracks',
      heroStat1Sub: 'Kids to Professional',
      heroStat2Title: 'Small Groups',
      heroStat2Sub: 'Personalized Attention',
      heroStat3Title: 'AR / EN',
      heroStat3Sub: 'Bilingual Environment',

      // About
      aboutEyebrow: 'ABOUT FEKRA',
      aboutTitle: 'An Academic & Technology Institution Built for Modern Thinkers',
      aboutLead:
        'FEKRA is a comprehensive educational institution serving children, teenagers, university students, and adults. We unite strong academic foundations, structured study skills, visual creativity, and modern technology under one roof.',
      aboutPhilosophyTitle: 'Educational Philosophy',
      aboutPhilosophyText:
        'Learning thrives when curiosity meets structure. We pair clear conceptual understanding with hands-on projects so learners build lasting confidence and independent thinking.',
      aboutMissionTitle: 'Our Mission',
      aboutMissionText:
        'To empower learners across every stage with disciplined academic support, creative fluency, and practical digital skills tailored to their individual pace.',
      aboutVisionTitle: 'Our Vision',
      aboutVisionText:
        'To stand as a trusted regional benchmark in integrated education—where academic rigor and technological fluency grow side by side.',
      pillar1Title: 'Quality Education',
      pillar1Desc: 'Structured curricula, clear methodology, and continuous assessment focused on genuine mastery.',
      pillar2Title: 'Creativity',
      pillar2Desc: 'Design thinking, visual expression, and problem-solving woven into every learning experience.',
      pillar3Title: 'Future Skills',
      pillar3Desc: 'Programming, digital literacy, robotics, and AI readiness designed for tomorrow’s landscape.',

      // Programs
      programsEyebrow: 'OUR PROGRAMS',
      programsTitle: 'Structured Pathways for Every Stage of Learning',
      programsSubtitle:
        'Four focused tracks designed for children, teenagers, university students, and adult learners.',
      programEnrollBtn: 'Select Program',
      programs: [
        {
          id: 'fekra-kids',
          badge: 'Ages & School Foundations',
          title: 'FEKRA KIDS',
          subtitle: 'Foundational Academics & Early Innovation',
          description:
            'A balanced program nurturing strong school performance alongside curiosity in coding, robotics, and creative thinking.',
          topics: [
            'Academic tutoring & core subjects',
            'Reading, writing & mathematics',
            'Guided study skills & habits',
            'Introductory robotics, coding & creative learning'
          ]
        },
        {
          id: 'fekra-digital',
          badge: 'Tech & Engineering Track',
          title: 'FEKRA DIGITAL',
          subtitle: 'Programming, Robotics & AI Literacy',
          description:
            'Practical technology education building real fluency in software logic, hardware systems, and responsible artificial intelligence.',
          topics: [
            'Structured programming foundations',
            'Artificial intelligence concepts & literacy',
            'Hands-on robotics engineering',
            'Computer skills & digital literacy'
          ]
        },
        {
          id: 'fekra-creative',
          badge: 'Design & Visual Arts',
          title: 'FEKRA CREATIVE',
          subtitle: 'Graphic Design & Visual Communication',
          description:
            'Studio-inspired training in visual composition, industry design tools, and compelling brand communication.',
          topics: [
            'Adobe Photoshop & Illustrator workflows',
            'Branding & visual identity systems',
            'Visual communication & layout craft',
            'Creative project exploration'
          ]
        },
        {
          id: 'fekra-professional',
          badge: 'University & Career',
          title: 'FEKRA PROFESSIONAL',
          subtitle: 'Advanced Academic & Career Acceleration',
          description:
            'Focused, high-standard mentorship for university learners and adults advancing their technical and design capabilities.',
          topics: [
            'University-level programming support',
            'Applied graphic design training',
            'Modern workplace digital skills',
            'Structured professional development'
          ]
        }
      ],

      // Academic Support
      academicEyebrow: 'ACADEMIC SUPPORT',
      academicTitle: 'Structured Guidance That Builds Academic Confidence',
      academicDesc:
        'We help students strengthen core concepts, organize their study routines, and prepare calmly for school assessments.',
      academicItems: [
        { title: 'School Tutoring', desc: 'Guided instruction aligned with school subjects and individual pace.' },
        { title: 'Homework Support', desc: 'Daily structured supervision to reinforce understanding and independence.' },
        { title: 'Subject Reinforcement', desc: 'Targeted revision to close foundational gaps before they compound.' },
        { title: 'Exam Preparation', desc: 'Practice strategies, time management, and mock assessment readiness.' },
        { title: 'Reading & Writing', desc: 'Comprehension, expression, and structured literacy across languages.' },
        { title: 'Mathematics', desc: 'Conceptual clarity, logical reasoning, and confident problem-solving.' },
        { title: 'Study Planning', desc: 'Actionable schedules, note-taking habits, and sustained focus skills.' }
      ],

      // Technology & Innovation
      techEyebrow: 'TECHNOLOGY & INNOVATION',
      techTitle: 'From First Logic Blocks to Real-World Software & AI',
      techDesc:
        'Learners move beyond passive screen use to become builders—experimenting with code, robotics hardware, web systems, and artificial intelligence.',
      techItems: [
        { tag: 'Visual Logic', title: 'Scratch Programming', desc: 'Interactive logic, storytelling, and algorithmic fundamentals for young creators.' },
        { tag: 'Core Language', title: 'Python Development', desc: 'Clean syntax, problem solving, data logic, and structured software scripting.' },
        { tag: 'Web Craft', title: 'Web Development', desc: 'Modern HTML, CSS, JavaScript, and responsive interface architecture.' },
        { tag: 'Hardware', title: 'Robotics Engineering', desc: 'Sensors, actuators, mechanical logic, and applied engineering challenges.' },
        { tag: 'Future Ready', title: 'AI Literacy', desc: 'Understanding how intelligent systems work, prompt thinking, and ethical use.' },
        { tag: 'Hands-On', title: 'Practical Tech Workshops', desc: 'Project-based lab sessions where ideas turn into working prototypes.' }
      ],

      // Graphic Design & Creative Learning
      creativeEyebrow: 'GRAPHIC DESIGN & CREATIVE LEARNING',
      creativeTitle: 'Visual Thinking, Design Craft & Portfolio Readiness',
      creativeDesc:
        'Our creative studio tracks cultivate taste, precision, and practical mastery of industry-standard design workflows.',
      creativeItems: [
        { title: 'Adobe Photoshop', desc: 'Photo retouching, compositing, typography, and raster visual production.' },
        { title: 'Adobe Illustrator', desc: 'Precision vector illustration, geometry, icon systems, and print-ready artwork.' },
        { title: 'Branding & Visual Identity', desc: 'Logo architecture, color palettes, typography systems, and brand guidelines.' },
        { title: 'Social Media Design', desc: 'Cohesive digital campaign visuals crafted for clarity and engagement.' },
        { title: 'Portfolio Development', desc: 'Curated real-world projects presented with professional polish.' }
      ],

      // Seasonal Academy
      seasonalEyebrow: 'SEASONAL ACADEMY',
      seasonalTitle: 'Year-Round Momentum Across Every Season',
      seasonalDesc:
        'Two distinct seasonal formats designed to match the academic calendar—steady reinforcement during the school year and immersive discovery during summer.',
      winterLabel: 'ACADEMIC YEAR TRACK',
      winterTitle: 'WINTER ACADEMY',
      winterDesc:
        'Regular academic support, structured tutoring, and progressive term-long courses aligned with school schedules.',
      winterPoints: [
        'Weekly school subject tutoring & homework guidance',
        'Structured multi-week technology & design modules',
        'Consistent study planning & exam readiness'
      ],
      winterCta: 'Register for Winter',
      summerLabel: 'INTENSIVE DISCOVERY',
      summerTitle: 'SUMMER ACADEMY',
      summerDesc:
        'Immersive educational camps combining robotics, creative studios, coding sprints, and collaborative hands-on workshops.',
      summerPoints: [
        'Thematic educational camps & project weeks',
        'Intensive robotics, coding & creative arts labs',
        'Team challenges, showcases & practical skill building'
      ],
      summerCta: 'Register for Summer',

      // Why FEKRA
      whyEyebrow: 'WHY FEKRA',
      whyTitle: 'Designed Around Every Learner’s Measurable Growth',
      whySubtitle:
        'An intentional learning environment focused on attention, application, and transparent progress.',
      whyItems: [
        {
          num: '01',
          title: 'Small Learning Groups',
          desc: 'Carefully sized cohorts ensure every student is heard, guided, and actively engaged.'
        },
        {
          num: '02',
          title: 'Practical Education',
          desc: 'Concepts are reinforced through labs, exercises, design briefs, and real-world applications.'
        },
        {
          num: '03',
          title: 'Personalized Progress Tracking',
          desc: 'Structured monthly evaluations and milestone tracking keep students and parents clearly informed.',
          linkText: 'Open Student Tracker →',
          linkHref: '/tracker'
        },
        {
          num: '04',
          title: 'Qualified Instructors',
          desc: 'Dedicated educators and practitioners committed to clarity, patience, and high standards.'
        }
      ],

      // Registration
      regEyebrow: 'ADMISSIONS & ENROLLMENT',
      regTitle: 'Register at FEKRA Academy',
      regDesc:
        'Complete the form below to submit a registration inquiry. All course details and schedules are confirmed directly with our admissions team.',
      regNoteTitle: 'Clear & Flexible Enrollment',
      regNoteItems: [
        'Serving children, teens, university students & adults',
        'Placement guidance tailored to age & level',
        'Schedule coordination with family & academic calendar'
      ],
      fieldStudentName: 'Student Full Name *',
      placeholderStudentName: 'Enter student full name',
      fieldAge: 'Age *',
      placeholderAge: 'e.g., 12',
      fieldEducationLevel: 'Education Level *',
      optionSelectLevel: 'Select education level',
      levelElementary: 'Elementary / Primary School',
      levelMiddle: 'Middle / Preparatory School',
      levelHigh: 'High / Secondary School',
      levelUniversity: 'University Student',
      levelAdult: 'Adult / Professional Learner',
      fieldProgram: 'Selected Program *',
      optionSelectProgram: 'Choose a program',
      progKids: 'FEKRA KIDS',
      progDigital: 'FEKRA DIGITAL',
      progCreative: 'FEKRA CREATIVE',
      progProfessional: 'FEKRA PROFESSIONAL',
      progAcademic: 'Academic Support',
      progWinter: 'Winter Academy',
      progSummer: 'Summer Academy',
      fieldParentContact: 'Parent / Guardian Contact Details',
      fieldParentContactHint: '(Required for learners under 18)',
      placeholderParentContact: '[Parent phone or email placeholder]',
      fieldSchedule: 'Preferred Schedule *',
      optionSelectSchedule: 'Choose preferred schedule',
      schedAfternoon: 'Weekday Afternoons',
      schedEvening: 'Weekday Evenings',
      schedWeekend: 'Weekend Sessions',
      schedSeasonal: 'Seasonal Camp / Flexible',
      fieldNotes: 'Additional Notes (Optional)',
      placeholderNotes: 'Share subject focus, goals, or questions...',
      submitRegBtn: 'Submit Registration',
      regSuccessTitle: 'Registration Inquiry Received',
      regSuccessDesc:
        'Thank you! Your inquiry has been recorded locally/on the academy server. Our team will confirm availability and details with you shortly.',
      regResetBtn: 'Submit Another Inquiry',
      regWhatsappBtn: 'Send Summary via WhatsApp',

      // Testimonials
      testimonialsEyebrow: 'COMMUNITY VOICES',
      testimonialsTitle: 'Student & Parent Feedback',
      testimonialsSubtitle:
        'Editable placeholder cards reserved for verified student and parent testimonials—never fabricated.',
      testimonials: [
        {
          quote: '[Verified Parent Testimonial Placeholder — Space reserved for an authentic parent review on academic progress and communication.]',
          author: '[Parent Name Placeholder]',
          role: '[Parent / Guardian • Editable Field]'
        },
        {
          quote: '[Verified Student Testimonial Placeholder — Space reserved for an authentic learner reflection on coding, robotics, or creative design.]',
          author: '[Student Name Placeholder]',
          role: '[Program Participant • Editable Field]'
        },
        {
          quote: '[Verified University / Adult Learner Placeholder — Space reserved for authentic feedback on professional training and mentorship.]',
          author: '[Learner Name Placeholder]',
          role: '[FEKRA Professional • Editable Field]'
        }
      ],

      // Contact
      contactEyebrow: 'CONTACT US',
      contactTitle: 'Connect With FEKRA Academy',
      contactDesc:
        'Reach out for program guidance, placement questions, or campus visits. Update the placeholders in fekra-content.js with official academy details.',
      contactPhoneLabel: 'Phone',
      contactEmailLabel: 'Email',
      contactAddressLabel: 'Location',
      contactHoursLabel: 'Opening Hours',
      contactWhatsappBtn: 'Message on WhatsApp',
      contactWhatsappNotice: 'Configurable WhatsApp number in fekra-content.js (placeholder currently active).',
      mapPlaceholderTitle: 'Interactive Campus Map Placeholder',
      mapPlaceholderDesc: 'Add your Google Maps embed URL in FEKRA_CONFIG.contact.mapEmbedUrl to display the live campus map.',

      // Footer
      footerNavTitle: 'Navigation',
      footerProgramsTitle: 'Programs',
      footerContactTitle: 'Contact & Hours',
      footerRights: 'FEKRA – Learning & Technology Academy. All rights reserved.',
      footerEditableNote: 'Editable content & configurable details powered by fekra-content.js'
    },

    ar: {
      brandName: 'فِكرة',
      brandDescriptor: 'أكاديمية التعلم والتكنولوجيا',
      tagline: 'كل مستقبل عظيم يبدأ بفكرة.',
      langToggle: 'English',

      // Navigation
      navHome: 'الرئيسية',
      navAbout: 'عن فِكرة',
      navPrograms: 'البرامج',
      navAcademic: 'الدعم الأكاديمي',
      navSeasonal: 'الأكاديمية الموسمية',
      navContact: 'تواصل معنا',
      navTracker: 'متابعة الطلاب',
      navRegister: 'سجّل الآن',

      // Hero
      heroEyebrow: 'أكاديمية التعلم والتكنولوجيا',
      heroHeadline: 'فكّر. تعلّم. أبدع. انمُ.',
      heroSupporting:
        'اكتشف عالماً من فرص التعلم المتكاملة. من التميز الأكاديمي إلى المهارات الإبداعية والابتكار الرقمي، تساعد فِكرة كل متعلم على إطلاق إمكاناته.',
      heroExploreBtn: 'استكشف البرامج',
      heroRegisterBtn: 'سجّل الآن',
      heroTaglineLabel: 'كل مستقبل عظيم يبدأ بفكرة.',
      heroStat1Title: '٤ مسارات متخصصة',
      heroStat1Sub: 'من الأطفال إلى الاحتراف',
      heroStat2Title: 'مجموعات صغيرة',
      heroStat2Sub: 'متابعة فردية دقيقة',
      heroStat3Title: 'عربي / إنجليزي',
      heroStat3Sub: 'بيئة تعليمية ثنائية اللغة',

      // About
      aboutEyebrow: 'عن أكاديمية فِكرة',
      aboutTitle: 'مؤسسة تعليمية وتكنولوجية مصممة لبناء جيل مفكر ومبدع',
      aboutLead:
        'فِكرة مؤسسة تعليمية شاملة تخدم الأطفال واليافعين وطلاب الجامعات والبالغين، وتجمع بين الدعم الأكاديمي الرصين ومهارات الدراسة والتصميم الإبداعي والبرمجة والتكنولوجيا الرقمية.',
      aboutPhilosophyTitle: 'الفلسفة التعليمية',
      aboutPhilosophyText:
        'ينمو التعلم الحقيقي عندما يلتقي الفضول بالمنهجية الواضحة. نربط الفهم العميق بالتطبيق العملي لبناء الثقة والاستقلالية في التفكير.',
      aboutMissionTitle: 'رسالتنا',
      aboutMissionText:
        'تمكين المتعلمين في مختلف المراحل عبر دعم أكاديمي منظم، وإتقان إبداعي، ومهارات رقمية عملية تتناسب مع قدرات كل طالب.',
      aboutVisionTitle: 'رؤيتنا',
      aboutVisionText:
        'أن نكون مرجعاً تعليمياً موثوقاً يجمع بين الجودة الأكاديمية والابتكار التكنولوجي في تجربة تعليمية حديثة.',
      pillar1Title: 'تعليم عالي الجودة',
      pillar1Desc: 'مناهج منظمة وأساليب تدريس واضحة وتقييم مستمر يركز على الفهم الحقيقي.',
      pillar2Title: 'الإبداع والابتكار',
      pillar2Desc: 'توظيف التفكير التصميمي والتعبير البصري وحل المشكلات في كل مسار.',
      pillar3Title: 'مهارات المستقبل',
      pillar3Desc: 'إعداد عملي في البرمجة والروبوتات والمهارات الرقمية والوعي بالذكاء الاصطناعي.',

      // Programs
      programsEyebrow: 'برامجنا التعليمية',
      programsTitle: 'مسارات متدرجة لكل مرحلة عمرية وتعليمية',
      programsSubtitle:
        'أربعة برامج رئيسية مصممة للأطفال واليافعين وطلاب الجامعات والمهنيين.',
      programEnrollBtn: 'اختر هذا البرنامج',
      programs: [
        {
          id: 'fekra-kids',
          badge: 'التأسيس والمرحلة المدرسية',
          title: 'FEKRA KIDS',
          subtitle: 'التأسيس الأكاديمي والابتكار المبكر',
          description:
            'برنامج متوازن يعزز التفوق الدراسي بالتوازي مع تنمية الفضول في البرمجة والروبوتات والتفكير الإبداعي.',
          topics: [
            'دروس التقوية والدعم الدراسي',
            'القراءة والكتابة والرياضيات',
            'تنمية مهارات الدراسة والتنظيم',
            'مبادئ الروبوتات والبرمجة والتعلم الإبداعي'
          ]
        },
        {
          id: 'fekra-digital',
          badge: 'المسار التقني والهندسي',
          title: 'FEKRA DIGITAL',
          subtitle: 'البرمجة والروبوتات والذكاء الاصطناعي',
          description:
            'تعليم تكنولوجي عملي يبني فهماً حقيقياً لمنطق البرمجة والأنظمة الذكية ومهارات الحاسوب الحديثة.',
          topics: [
            'أساسيات البرمجة المنهجية',
            'مفاهيم والوعي بالذكاء الاصطناعي',
            'تطبيقات الروبوتات العملية',
            'مهارات الحاسوب والثقافة الرقمية'
          ]
        },
        {
          id: 'fekra-creative',
          badge: 'التصميم والفنون البصرية',
          title: 'FEKRA CREATIVE',
          subtitle: 'التصميم الجرافيكي والتواصل البصري',
          description:
            'تدريب عملي على التكوين البصري وأدوات التصميم الاحترافية وبناء الهوية البصرية بأسلوب استوديو حديث.',
          topics: [
            'برامج Photoshop و Illustrator',
            'تصميم العلامات التجارية والهوية البصرية',
            'التواصل البصري وتنسيق المحتوى',
            'تطوير المشاريع الإبداعية'
          ]
        },
        {
          id: 'fekra-professional',
          badge: 'الجامعات والتطوير المهني',
          title: 'FEKRA PROFESSIONAL',
          subtitle: 'الدعم الجامعي والتمكين المهني',
          description:
            'إرشاد متخصص لطلاب الجامعات والبالغين لتعزيز قدراتهم البرمجية والتصميمية والرقمية وفق معايير احترافية.',
          topics: [
            'دعم البرمجة على المستوى الجامعي',
            'تدريب متقدم في التصميم الجرافيكي',
            'المهارات الرقمية لسوق العمل',
            'برامج التطوير المهني المستمر'
          ]
        }
      ],

      // Academic Support
      academicEyebrow: 'الدعم الأكاديمي',
      academicTitle: 'مرافقة دراسية منظمة تبني الثقة والتفوق',
      academicDesc:
        'نساعد الطلبة على ترسيخ المفاهيم الأساسية، وتنظيم روتينهم الدراسي، والاستعداد الهادئ والواثق للاختبارات.',
      academicItems: [
        { title: 'التقوية المدرسية', desc: 'شرح موجه يواكب المواد الدراسية ويراعي الفروق الفردية.' },
        { title: 'متابعة الواجبات', desc: 'إشراف يومي منظم يرسخ الفهم ويعزز الاعتماد على النفس.' },
        { title: 'تعزيز المواد الأساسية', desc: 'مراجعة مستهدفة لمعالجة الفجوات المعرفية مبكراً.' },
        { title: 'الاستعداد للاختبارات', desc: 'استراتيجيات مراجعة وتدريب على إدارة الوقت ونماذج التقييم.' },
        { title: 'القراءة والكتابة', desc: 'تطوير الفهم القرائي والتعبير الكتابي السليم.' },
        { title: 'الرياضيات', desc: 'بناء وضوح المفاهيم والتفكير المنطقي وحل المسائل بثقة.' },
        { title: 'تخطيط الدراسة', desc: 'جداول مذاكرة عملية ومهارات تدوين الملاحظات والتركيز.' }
      ],

      // Technology & Innovation
      techEyebrow: 'التكنولوجيا والابتكار',
      techTitle: 'من اللبنات البرمجية الأولى إلى تطوير الويب والذكاء الاصطناعي',
      techDesc:
        'ينتقل المتعلمون من مجرد استخدام الشاشات إلى بناء المشاريع عبر البرمجة والروبوتات وتطوير الويب وورش التكنولوجيا العملية.',
      techItems: [
        { tag: 'تفكير منطقي', title: 'برمجة Scratch', desc: 'بناء المنطق التفاعلي والقصص والألعاب التعليمية للمبتدئين.' },
        { tag: 'لغة أساسية', title: 'برمجة Python', desc: 'كتابة شيفرات نظيفة وحل المشكلات وبناء الأساس البرمجي القوي.' },
        { tag: 'تطوير الويب', title: 'تطوير مواقع الويب', desc: 'أساسيات HTML و CSS و JavaScript وتصميم واجهات متجاوبة.' },
        { tag: 'أنظمة مدمجة', title: 'الروبوتات الهندسية', desc: 'العمل مع الحساسات والمحركات وتحديات التصميم الهندسي.' },
        { tag: 'مهارات المستقبل', title: 'الثقافة بالذكاء الاصطناعي', desc: 'فهم آلية عمل الأنظمة الذكية واستخدامها بوعي ومسؤولية.' },
        { tag: 'تطبيق عملي', title: 'ورش التكنولوجيا التطبيقية', desc: 'جلسات مختبر عملية لتحويل الأفكار إلى نماذج حقيقية.' }
      ],

      // Graphic Design & Creative Learning
      creativeEyebrow: 'التصميم الجرافيكي والتعلم الإبداعي',
      creativeTitle: 'التفكير البصري وإتقان أدوات التصميم وبناء ملف الأعمال',
      creativeDesc:
        'تنمي مساراتنا الإبداعية الذوق البصري والدقة التصميمية والمهارة العملية في برامج التصميم المعتمدة.',
      creativeItems: [
        { title: 'برنامج Photoshop', desc: 'تعديل الصور والدمج الإبداعي والخطوط وإنتاج التصاميم الرقمية.' },
        { title: 'برنامج Illustrator', desc: 'الرسم المتجهي الدقيق والأيقونات والتصاميم الجاهزة للطباعة.' },
        { title: 'العلامات التجارية والهوية البصرية', desc: 'تصميم الشعارات ولوحات الألوان وأنظمة الهوية المتكاملة.' },
        { title: 'تصميم منصات التواصل', desc: 'إنتاج محتوى بصري متناسق وواضح للحملات الرقمية.' },
        { title: 'بناء ملف الأعمال (Portfolio)', desc: 'تجميع مشاريع عملية منتقاة وعرضها بأسلوب احترافي.' }
      ],

      // Seasonal Academy
      seasonalEyebrow: 'الأكاديمية الموسمية',
      seasonalTitle: 'استمرارية تعليمية متجددة في كل موسم',
      seasonalDesc:
        'برنامجان موسميان مصممان بما يلائم التقويم الدراسي: متابعة أكاديمية منتظمة شتاءً ومخيمات ابتكار مكثفة صيفاً.',
      winterLabel: 'مسار العام الدراسي',
      winterTitle: 'الأكاديمية الشتوية',
      winterDesc:
        'دعم أكاديمي منتظم، ودروس تقوية، ودورات منظمة تواكب العام الدراسي وتمنح الطالب ثباتاً وتفوقاً مستمراً.',
      winterPoints: [
        'متابعة أسبوعية للمواد الدراسية والواجبات',
        'دورات منظمة في التكنولوجيا والتصميم على مدار الفصل',
        'تخطيط دراسي مستمر واستعداد مبكر للاختبارات'
      ],
      winterCta: 'سجّل في البرنامج الشتوي',
      summerLabel: 'مخيمات الاكتشاف المكثفة',
      summerTitle: 'الأكاديمية الصيفية',
      summerDesc:
        'مخيمات تعليمية تفاعلية تجمع بين الروبوتات والأنشطة الإبداعية والبرمجة وورش العمل المكثفة.',
      summerPoints: [
        'مخيمات تعليمية موضوعية وأسابيع مشاريع عملية',
        'مختبرات مكثفة في الروبوتات والبرمجة والفنون البصرية',
        'عمل جماعي وتحديات ابتكارية وعروض للمشاريع'
      ],
      summerCta: 'سجّل في المخيم الصيفي',

      // Why FEKRA
      whyEyebrow: 'لماذا فِكرة؟',
      whyTitle: 'بيئة تعليمية مصممة لقياس التقدم الفعلي لكل طالب',
      whySubtitle:
        'نركز على جودة التفاعل، والتطبيق العملي، ومتابعة التطور الفردي بشفافية.',
      whyItems: [
        {
          num: '01',
          title: 'مجموعات تعليمية صغيرة',
          desc: 'أعداد مدروسة تضمن حصول كل طالب على الاهتمام الكافي والمشاركة الفاعلة.'
        },
        {
          num: '02',
          title: 'تعليم عملي وتطبيقي',
          desc: 'ترسيخ المفاهيم من خلال المشاريع والتجارب والمهام التصميمية والبرمجية الواقعية.'
        },
        {
          num: '03',
          title: 'متابعة فردية لتقدم الطالب',
          desc: 'تقييمات شهرية منظمة ولوحة متابعة واضحة تُبقي الطالب وولي الأمر على اطلاع دائم.',
          linkText: 'فتح لوحة متابعة الطلاب ←',
          linkHref: '/tracker'
        },
        {
          num: '04',
          title: 'مدربون ومعلمون مؤهلون',
          desc: 'فريق تدريسي ملتزم بالوضوح والصبر والمعايير الأكاديمية والتقنية العالية.'
        }
      ],

      // Registration
      regEyebrow: 'القبول والتسجيل',
      regTitle: 'سجّل في أكاديمية فِكرة',
      regDesc:
        'أكمل النموذج أدناه لإرسال طلب التسجيل. يتم تأكيد المواعيد وتفاصيل الالتحاق مباشرة عبر فريق الأكاديمية.',
      regNoteTitle: 'تسجيل واضح ومرن',
      regNoteItems: [
        'برامج للأطفال واليافعين وطلاب الجامعات والبالغين',
        'توجيه مناسب حسب العمر والمستوى التعليمي',
        'تنسيق الجداول بما يناسب التزامات الأسرة والدراسة'
      ],
      fieldStudentName: 'اسم الطالب الكامل *',
      placeholderStudentName: 'أدخل الاسم الكامل للطالب',
      fieldAge: 'العمر *',
      placeholderAge: 'مثال: 12',
      fieldEducationLevel: 'المرحلة التعليمية *',
      optionSelectLevel: 'اختر المرحلة التعليمية',
      levelElementary: 'المرحلة الابتدائية',
      levelMiddle: 'المرحلة الإعدادية / المتوسطة',
      levelHigh: 'المرحلة الثانوية',
      levelUniversity: 'طالب جامعي',
      levelAdult: 'متعلم بالغ / مهني',
      fieldProgram: 'البرنامج المطلوب *',
      optionSelectProgram: 'اختر البرنامج',
      progKids: 'FEKRA KIDS',
      progDigital: 'FEKRA DIGITAL',
      progCreative: 'FEKRA CREATIVE',
      progProfessional: 'FEKRA PROFESSIONAL',
      progAcademic: 'الدعم الأكاديمي',
      progWinter: 'الأكاديمية الشتوية',
      progSummer: 'الأكاديمية الصيفية',
      fieldParentContact: 'بيانات التواصل مع ولي الأمر',
      fieldParentContactHint: '(مطلوب لمن هم دون 18 عاماً)',
      placeholderParentContact: '[رقم الهاتف أو البريد الإلكتروني – قابل للتعديل]',
      fieldSchedule: 'الجدول المفضل *',
      optionSelectSchedule: 'اختر الفترة المناسبة',
      schedAfternoon: 'أيام الأسبوع – بعد الظهر',
      schedEvening: 'أيام الأسبوع – مساءً',
      schedWeekend: 'عطلة نهاية الأسبوع',
      schedSeasonal: 'مخيم موسمي / مرن',
      fieldNotes: 'ملاحظات إضافية (اختياري)',
      placeholderNotes: 'شاركنا المواد المطلوبة أو الأهداف أو أي استفسار...',
      submitRegBtn: 'إرسال طلب التسجيل',
      regSuccessTitle: 'تم استلام طلب التسجيل بنجاح',
      regSuccessDesc:
        'شكراً لتواصلك مع أكاديمية فِكرة! تم حفظ طلبك بنجاح، وسيتواصل معك فريقنا لتأكيد التفاصيل والمواعيد.',
      regResetBtn: 'إرسال طلب آخر',
      regWhatsappBtn: 'إرسال ملخص الطلب عبر واتساب',

      // Testimonials
      testimonialsEyebrow: 'آراء مجتمع فِكرة',
      testimonialsTitle: 'آراء الطلبة وأولياء الأمور',
      testimonialsSubtitle:
        'نماذج قابلة للتعديل مخصصة لإضافة آراء حقيقية وموثقة دون أي محتوى مُختلق.',
      testimonials: [
        {
          quote: '[نموذج رأي ولي أمر موثق – مساحة مخصصة لإضافة تقييم حقيقي حول التقدم الدراسي والتواصل مع الأكاديمية.]',
          author: '[اسم ولي الأمر – قابل للتعديل]',
          role: '[ولي أمر • حقل قابل للتعديل]'
        },
        {
          quote: '[نموذج رأي طالب موثق – مساحة مخصصة لإضافة انطباع حقيقي حول دروس البرمجة أو الروبوتات أو التصميم.]',
          author: '[اسم الطالب – قابل للتعديل]',
          role: '[مشارك في البرنامج • حقل قابل للتعديل]'
        },
        {
          quote: '[نموذج رأي متعلم جامعي / مهني – مساحة مخصصة لإضافة تقييم حقيقي حول التدريب والتأهيل التقني.]',
          author: '[اسم المتدرب – قابل للتعديل]',
          role: '[FEKRA Professional • حقل قابل للتعديل]'
        }
      ],

      // Contact
      contactEyebrow: 'تواصل معنا',
      contactTitle: 'ابقَ على تواصل مع أكاديمية فِكرة',
      contactDesc:
        'تواصل معنا للاستفسار عن البرامج أو تحديد المستوى أو زيارة الأكاديمية. يمكنك تعديل بيانات التواصل من ملف fekra-content.js.',
      contactPhoneLabel: 'الهاتف',
      contactEmailLabel: 'البريد الإلكتروني',
      contactAddressLabel: 'الموقع',
      contactHoursLabel: 'ساعات العمل',
      contactWhatsappBtn: 'تواصل عبر واتساب',
      contactWhatsappNotice: 'رقم واتساب قابل للتعديل في ملف fekra-content.js (تُستخدم قيمة افتراضية حالياً).',
      mapPlaceholderTitle: 'مساحة خريطة الموقع التفاعلية',
      mapPlaceholderDesc: 'أضف رابط تضمين خرائط Google في FEKRA_CONFIG.contact.mapEmbedUrl لعرض الخريطة المباشرة.',

      // Footer
      footerNavTitle: 'روابط سريعة',
      footerProgramsTitle: 'البرامج',
      footerContactTitle: 'التواصل والساعات',
      footerRights: 'أكاديمية فِكرة للتعلم والتكنولوجيا. جميع الحقوق محفوظة.',
      footerEditableNote: 'محتوى وبيانات قابلة للتعديل بسهولة عبر fekra-content.js'
    }
  }
};
