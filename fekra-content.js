/**
 * FEKRA – Learning & Technology Academy
 * Editable Content, Course Information, Placeholders & Bilingual Configuration (EN / AR)
 *
 * Replace any placeholder values (marked with [Placeholder]) with official academy details.
 */
window.FEKRA_CONFIG = {
  // Configurable WhatsApp contact number (digits only with country code, e.g., '96170000000')
  whatsappNumber: '000000000000',

  // Editable Contact & Location Placeholders (never fabricated)
  contact: {
    phoneDisplay: '[Phone Number Placeholder]',
    emailDisplay: '[Email Address Placeholder]',
    addressEn: '[Academy Street Address, City – Editable Placeholder]',
    addressAr: '[عنوان الأكاديمية التفصيلي، المدينة – قابل للتعديل]',
    hoursEn: '[Opening Hours Placeholder – e.g., Mon–Sat: HH:MM – HH:MM]',
    hoursAr: '[ساعات العمل – مثال: الإثنين–السبت: 00:00 – 00:00]',
    mapEmbedUrl: '',
    social: {
      instagram: '#contact',
      facebook: '#contact',
      linkedin: '#contact',
      youtube: '#contact'
    }
  },

  translations: {
    en: {
      brandName: 'FEKRA',
      brandDescriptor: 'LEARNING & TECHNOLOGY ACADEMY',
      tagline: 'EVERY GREAT FUTURE STARTS WITH AN IDEA.',
      langToggle: 'العربية',

      // 01. Header
      navHome: 'Home',
      navAbout: 'About',
      navPrograms: 'Programs',
      navAcademic: 'Academic Support',
      navSeasonal: 'Seasonal Programs',
      navContact: 'Contact',
      navTracker: 'Student Tracker',
      navRegister: 'Register Now',

      // 02. Hero
      heroEyebrow: 'LEARNING & TECHNOLOGY ACADEMY',
      heroHeadline: 'Think. Learn. Create. Grow.',
      heroSupporting:
        'Discover a world of learning opportunities. From academic excellence to creative skills and digital innovation, FEKRA helps every learner unlock their potential.',
      heroExploreBtn: 'Explore Programs',
      heroRegisterBtn: 'Register Now',
      heroTaglineLabel: 'Every great future starts with an idea.',
      heroFloatLabel: 'INTEGRATED ACADEMY',
      heroFloatText: 'Children • Teens • University • Adults',
      heroStat1Title: '4 Core Tracks',
      heroStat1Sub: 'Kids to Professional',
      heroStat2Title: 'Small Groups',
      heroStat2Sub: 'Personalized Attention',
      heroStat3Title: 'AR / EN',
      heroStat3Sub: 'Bilingual Environment',

      // 03. About FEKRA
      aboutEyebrow: 'ABOUT FEKRA',
      aboutTitle: 'More Than Learning. A World of Possibilities.',
      aboutLead:
        'FEKRA is a comprehensive educational institution serving children, teenagers, university students, and adults—uniting academic tutoring, study skills, creative education, graphic design, programming, and digital technology.',
      aboutPhilosophyTitle: 'Educational Philosophy',
      aboutPhilosophyText:
        'Curiosity flourishes inside clear structure. We pair conceptual mastery with hands-on creation so every learner develops independent, resilient thinking.',
      aboutMissionTitle: 'Mission',
      aboutMissionText:
        'To empower learners at every stage with focused academic support, visual creativity, and practical digital fluency at their own pace.',
      aboutVisionTitle: 'Vision',
      aboutVisionText:
        'To serve as a trusted benchmark in modern integrated education where academic discipline and future technology evolve together.',
      aboutValuesTitle: 'Core Values',
      aboutValuesText:
        'Intellectual curiosity, clarity of craft, ethical technology use, and genuine care for measurable student growth.',
      pillar1Title: 'Quality Education',
      pillar1Desc: 'Structured curricula, clear methodology, and continuous assessment focused on genuine mastery.',
      pillar2Title: 'Creativity',
      pillar2Desc: 'Design thinking, visual expression, and problem-solving woven into every learning experience.',
      pillar3Title: 'Future Skills',
      pillar3Desc: 'Programming, digital literacy, robotics, and AI readiness designed for tomorrow’s landscape.',

      // 04. Our Programs
      programsEyebrow: 'OUR PROGRAMS',
      programsTitle: 'Explore. Discover. Develop Your Potential.',
      programsSubtitle:
        'Four distinct learning identities tailored for children, teenagers, university learners, and professionals.',
      programExploreBtn: 'Explore Program',
      programRegisterDirectBtn: 'Register in This Program',
      programs: [
        {
          id: 'fekra-kids',
          variant: 'kids',
          badge: 'Ages & Foundations',
          title: 'FEKRA KIDS',
          image: 'images/fekra-kids.jpg',
          imageAlt: 'Young learners building robotics and solving academic challenges at FEKRA Kids',
          shortDesc: 'Academic tutoring, reading, writing, mathematics, study skills, robotics, coding, and creative learning.',
          overview: 'Designed to build unshakeable school foundations while sparking early curiosity in logic, engineering, and creative problem-solving.',
          topics: [
            'Academic tutoring & homework guidance',
            'Reading, writing & mathematics fluency',
            'Organized study skills & focus habits',
            'Introductory robotics, coding & creative learning'
          ]
        },
        {
          id: 'fekra-digital',
          variant: 'digital',
          badge: 'Technology & Systems',
          title: 'FEKRA DIGITAL',
          image: 'images/fekra-tech.jpg',
          imageAlt: 'Learners building code and robotics circuits in FEKRA Digital lab',
          shortDesc: 'Programming, artificial intelligence, robotics, computer skills, and digital literacy.',
          overview: 'Equips teenagers and aspiring technologists with authentic computational thinking, hardware prototyping, and smart AI literacy.',
          topics: [
            'Structured programming & algorithms',
            'Artificial intelligence concepts & literacy',
            'Applied robotics & sensor logic',
            'Essential computer skills & digital literacy'
          ]
        },
        {
          id: 'fekra-creative',
          variant: 'creative',
          badge: 'Studio & Visual Craft',
          title: 'FEKRA CREATIVE',
          image: 'images/fekra-creative.jpg',
          imageAlt: 'Graphic design studio desk with vector layouts and color palettes at FEKRA Creative',
          shortDesc: 'Graphic design, Photoshop, Illustrator, branding, and visual communication.',
          overview: 'A studio-oriented track teaching visual hierarchy, Adobe creative workflows, brand architecture, and portfolio craft.',
          topics: [
            'Adobe Photoshop & image compositing',
            'Adobe Illustrator & vector geometry',
            'Branding & visual identity systems',
            'Visual communication & design critique'
          ]
        },
        {
          id: 'fekra-professional',
          variant: 'professional',
          badge: 'University & Career',
          title: 'FEKRA PROFESSIONAL',
          image: 'images/fekra-hero.jpg',
          imageAlt: 'University learners and mentors collaborating in FEKRA Professional track',
          shortDesc: 'University-level programming support, graphic design training, digital skills, and professional development.',
          overview: 'Targeted mentorship for university students and adult professionals seeking advanced technical depth and career-ready fluency.',
          topics: [
            'University-level programming support',
            'Applied graphic design & brand training',
            'Modern workplace digital skills',
            'Structured professional development'
          ]
        }
      ],

      // 05. Academic Support
      academicEyebrow: 'ACADEMIC SUPPORT',
      academicTitle: 'Build Strong Foundations. Achieve More.',
      academicDesc:
        'Calm, methodical academic guidance that strengthens subject comprehension, sharpens study organization, and prepares learners for every exam.',
      academicItems: [
        { num: '01', title: 'School Tutoring', desc: 'Guided instruction tailored to core school subjects and individual pace.' },
        { num: '02', title: 'Homework Support', desc: 'Daily structured supervision to reinforce understanding and independent habits.' },
        { num: '03', title: 'Subject Reinforcement', desc: 'Targeted revision that closes conceptual gaps before they accumulate.' },
        { num: '04', title: 'Exam Preparation', desc: 'Calm mock assessments, revision strategies, and confident test readiness.' },
        { num: '05', title: 'Reading and Writing', desc: 'Literacy fluency, structured expression, and analytical comprehension.' },
        { num: '06', title: 'Mathematics', desc: 'Logical reasoning, clear step-by-step foundations, and problem mastery.' },
        { num: '07', title: 'Study Planning', desc: 'Practical weekly study blueprints and effective note-taking methods.' },
        { num: '08', title: 'Time Management & Agenda Skills', desc: 'Actionable agenda habits that build discipline, balance, and focus.' }
      ],

      // 06. Technology & Innovation
      techEyebrow: 'TECHNOLOGY & INNOVATION',
      techTitle: 'Understand Technology. Shape the Future.',
      techDesc:
        'Inside our technology studio, learners transition from passive consumers to thoughtful builders—exploring software, hardware, and intelligent systems.',
      techItems: [
        { id: 'coding', tag: 'FOUNDATION', title: 'Coding', desc: 'Algorithmic thinking, logic structures, and clean problem decomposition across levels.' },
        { id: 'scratch', tag: 'CREATIVE LOGIC', title: 'Scratch', desc: 'Interactive visual programming for young minds to build stories, simulations, and games.' },
        { id: 'python', tag: 'CORE LANGUAGE', title: 'Python', desc: 'Readable, industry-standard programming for data logic, automation, and software foundations.' },
        { id: 'web', tag: 'INTERFACE CRAFT', title: 'Web Development', desc: 'Semantic HTML, modern responsive CSS, and interactive JavaScript architecture.' },
        { id: 'robotics', tag: 'HARDWARE LAB', title: 'Robotics', desc: 'Microcontrollers, sensors, mechanical assembly, and autonomous problem solving.' },
        { id: 'ai', tag: 'SMART SYSTEMS', title: 'AI Literacy', desc: 'Understanding machine intelligence, responsible usage, and critical evaluation.' },
        { id: 'workshops', tag: 'APPLIED LABS', title: 'Practical Technology Workshops', desc: 'Focused hands-on sessions turning theoretical ideas into working prototypes.' }
      ],

      // 07. Graphic Design & Creative Learning
      creativeEyebrow: 'GRAPHIC DESIGN & CREATIVE LEARNING',
      creativeTitle: 'Turn Your Ideas Into Visual Experiences.',
      creativeDesc:
        'An artistic studio environment where precision tools meet thoughtful visual storytelling and real portfolio creation.',
      creativeShowcaseTitle1: 'Visual Identity Specimen',
      creativeShowcaseSub1: 'Logo systems, grids & typography',
      creativeShowcaseTitle2: 'Editorial & Campaign Craft',
      creativeShowcaseSub2: 'Digital layouts & brand consistency',
      creativeItems: [
        { num: '01', title: 'Photoshop', desc: 'Compositing, retouching, color grading, and high-craft raster production.' },
        { num: '02', title: 'Illustrator', desc: 'Precision vector illustration, geometric marks, and print-ready artwork.' },
        { num: '03', title: 'Branding', desc: 'Strategic brand architecture from conceptual moodboards to complete systems.' },
        { num: '04', title: 'Visual Identity', desc: 'Typography hierarchies, refined palettes, and memorable visual languages.' },
        { num: '05', title: 'Social Media Design', desc: 'Cohesive digital storytelling crafted for clarity and visual authority.' },
        { num: '06', title: 'Portfolio Development', desc: 'Curated real-world case studies prepared for university or creative careers.' }
      ],

      // 08. Seasonal Academy
      seasonalEyebrow: 'SEASONAL ACADEMY',
      seasonalTitle: 'Year-Round Momentum Across Every Season',
      seasonalDesc:
        'Two visually distinct seasonal pathways structured around the rhythm of the academic year.',
      winterLabel: 'TERM-TIME STRUCTURE',
      winterTitle: 'WINTER ACADEMY',
      winterDesc:
        'Regular academic support, tutoring, study skills, and structured courses aligned smoothly with school terms.',
      winterPoints: [
        'Regular academic support across core subjects',
        'Focused tutoring & guided homework sessions',
        'Practical study skills, planning & exam readiness',
        'Structured multi-week courses in tech & design'
      ],
      winterCta: 'Register for Winter Academy',
      summerLabel: 'INTENSIVE EXPLORATION',
      summerTitle: 'SUMMER ACADEMY',
      summerDesc:
        'Educational camps, robotics, creative activities, coding, science, and intensive workshops that turn summer into discovery.',
      summerPoints: [
        'Thematic educational camps & collaborative challenges',
        'Hands-on robotics, coding & science explorations',
        'Creative design & visual storytelling studios',
        'Intensive project workshops & final showcases'
      ],
      summerCta: 'Register for Summer Academy',

      // 09. Why FEKRA
      whyEyebrow: 'WHY FEKRA',
      whyTitle: 'Learning With Purpose. Growing With Confidence.',
      whySubtitle:
        'Every detail of the academy experience is calibrated to support measurable growth and calm confidence.',
      whyItems: [
        { num: '01', title: 'Small Learning Groups', desc: 'Focused cohort sizes ensure every learner is heard, supported, and challenged.' },
        { num: '02', title: 'Practical Education', desc: 'Concepts become durable skills through real exercises, labs, and creative projects.' },
        {
          num: '03',
          title: 'Personalized Progress Tracking',
          desc: 'Structured monthly evaluations and milestone tracking keep students and parents clearly informed.',
          linkText: 'Open Student Tracker →',
          linkHref: '/tracker'
        },
        { num: '04', title: 'Qualified Instructors', desc: 'Dedicated educators and practitioners committed to clarity, patience, and high standards.' },
        { num: '05', title: 'Programs for Different Ages', desc: 'Thoughtfully paced tracks tailored for kids, teenagers, university students, and adults.' },
        { num: '06', title: 'Supportive Learning Environment', desc: 'Calm, welcoming architectural spaces designed to inspire focus and curiosity.' }
      ],

      // 10. Student Projects & Activities
      galleryEyebrow: 'STUDENT PROJECTS & ACTIVITIES',
      galleryTitle: 'Inside the FEKRA Learning Experience',
      gallerySubtitle:
        'A visual glimpse into hands-on workshops, creative studios, robotics labs, and collaborative learning moments.',
      galleryItems: [
        {
          span: 'wide',
          image: 'images/fekra-hero.jpg',
          category: 'Educational Experiences',
          title: 'Mentored Studio Collaboration',
          caption: 'Small-group academic & technology guidance in calm daylight studios.'
        },
        {
          span: 'tall',
          image: 'images/fekra-creative.jpg',
          category: 'Creative Work',
          title: 'Visual Identity & Layout Craft',
          caption: 'Geometric vector systems, palettes, and studio portfolio exercises.'
        },
        {
          span: 'standard',
          image: 'images/fekra-tech.jpg',
          category: 'Technology Activities',
          title: 'Robotics & Code Prototyping',
          caption: 'Microcontroller circuits paired with structured programming labs.'
        },
        {
          span: 'standard',
          image: 'images/fekra-kids.jpg',
          category: 'Student Projects',
          title: 'Foundational STEM Challenges',
          caption: 'Young learners building logic, numeracy, and mechanical intuition.'
        },
        {
          span: 'wide',
          image: 'images/fekra-summer.jpg',
          category: 'Workshops',
          title: 'Intensive Team Workshops',
          caption: 'Collaborative robotics testing and seasonal camp showcases.'
        },
        {
          span: 'standard',
          image: 'images/fekra-about.jpg',
          category: 'Academic Habits',
          title: 'Study Planning & Agenda Mastery',
          caption: 'Structured time management and focused exam preparation.'
        }
      ],

      // 11. Testimonials (Authentic Placeholders Only)
      testimonialsEyebrow: 'COMMUNITY VOICES',
      testimonialsTitle: 'Voices From the FEKRA Community',
      testimonialsSubtitle:
        'Reserved for authentic, verified student and parent feedback—editable directly in fekra-content.js without fabricated quotes.',
      testimonials: [
        {
          quote: '[Verified Parent Feedback Placeholder — Space reserved for an authentic parent reflection on academic progress, study habits, and academy communication.]',
          author: '[Parent Name Placeholder]',
          role: '[Parent / Guardian • Editable Placeholder]'
        },
        {
          quote: '[Verified Student Feedback Placeholder — Space reserved for an authentic learner reflection on coding, robotics, or graphic design workshops.]',
          author: '[Student Name Placeholder]',
          role: '[FEKRA Digital / Creative • Editable Placeholder]'
        },
        {
          quote: '[Verified Academic Support Feedback Placeholder — Space reserved for an authentic reflection on exam preparation and personalized follow-up.]',
          author: '[Student / Parent Name Placeholder]',
          role: '[Academic Support • Editable Placeholder]'
        },
        {
          quote: '[Verified University / Adult Learner Placeholder — Space reserved for authentic feedback on professional training and mentorship.]',
          author: '[Learner Name Placeholder]',
          role: '[FEKRA Professional • Editable Placeholder]'
        }
      ],

      // 12. Registration
      regEyebrow: 'ADMISSIONS & ENROLLMENT',
      regTitle: 'Your Next Chapter Starts Here.',
      regDesc:
        'Submit your registration inquiry below. Our admissions team coordinates level placement and confirms schedules directly with each family or learner.',
      regNoteTitle: 'Simple, Guided Admissions',
      regNoteItems: [
        'Open to children, teenagers, university students & adults',
        'Level-appropriate placement & study consultation',
        'Direct WhatsApp & phone confirmation with families'
      ],
      regDirectWhatsappLabel: 'Prefer direct messaging?',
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
        'Thank you! Your inquiry has been recorded. Our admissions team will follow up directly to confirm schedule availability.',
      regResetBtn: 'Submit Another Inquiry',
      regWhatsappBtn: 'Send Summary via WhatsApp',

      // 13. Contact
      contactEyebrow: 'CONTACT',
      contactTitle: 'Visit or Connect With FEKRA',
      contactDesc:
        'Use the editable placeholders in fekra-content.js to configure official phone, WhatsApp, campus map embed, opening hours, and social handles.',
      contactPhoneLabel: 'Phone',
      contactEmailLabel: 'Email',
      contactAddressLabel: 'Location',
      contactHoursLabel: 'Opening Hours',
      contactWhatsappBtn: 'Message on WhatsApp',
      contactWhatsappNotice: 'Configurable WhatsApp number in fekra-content.js (placeholder currently active).',
      mapPlaceholderTitle: 'Campus Location Map Placeholder',
      mapPlaceholderDesc: 'Add your Google Maps embed URL in FEKRA_CONFIG.contact.mapEmbedUrl to display the live campus map.',

      // 14. Footer & Newsletter
      footerIntro:
        'A modern learning and technology academy uniting academic rigor, creative design, and future digital skills.',
      footerNavTitle: 'Navigation',
      footerProgramsTitle: 'Programs',
      footerContactTitle: 'Contact',
      footerNewsletterTitle: 'Academy Updates',
      footerNewsletterDesc: 'Subscribe to receive seasonal program dates and workshop announcements.',
      newsletterPlaceholder: 'Enter your email address',
      newsletterBtn: 'Subscribe',
      newsletterSuccess: 'Subscribed! Thank you for joining FEKRA updates.',
      newsletterError: 'Please enter a valid email address.',
      footerRights: 'FEKRA – Learning & Technology Academy. All rights reserved.',
      footerEditableNote: 'Editable content & configurable settings in fekra-content.js'
    },

    ar: {
      brandName: 'فِكرة',
      brandDescriptor: 'أكاديمية التعلم والتكنولوجيا',
      tagline: 'كل مستقبل عظيم يبدأ بفكرة.',
      langToggle: 'English',

      // 01. Header
      navHome: 'الرئيسية',
      navAbout: 'عن فِكرة',
      navPrograms: 'البرامج',
      navAcademic: 'الدعم الأكاديمي',
      navSeasonal: 'الأكاديمية الموسمية',
      navContact: 'تواصل معنا',
      navTracker: 'متابعة الطلاب',
      navRegister: 'سجّل الآن',

      // 02. Hero
      heroEyebrow: 'أكاديمية التعلم والتكنولوجيا',
      heroHeadline: 'فكّر. تعلّم. أبدع. انمُ.',
      heroSupporting:
        'اكتشف عالماً من فرص التعلم المتكاملة. من التميز الأكاديمي إلى المهارات الإبداعية والابتكار الرقمي، تساعد فِكرة كل متعلم على إطلاق إمكاناته.',
      heroExploreBtn: 'استكشف البرامج',
      heroRegisterBtn: 'سجّل الآن',
      heroTaglineLabel: 'كل مستقبل عظيم يبدأ بفكرة.',
      heroFloatLabel: 'أكاديمية متكاملة',
      heroFloatText: 'الأطفال • اليافعون • الجامعات • البالغون',
      heroStat1Title: '٤ مسارات رئيسية',
      heroStat1Sub: 'من التأسيس إلى الاحتراف',
      heroStat2Title: 'مجموعات صغيرة',
      heroStat2Sub: 'متابعة فردية دقيقة',
      heroStat3Title: 'عربي / إنجليزي',
      heroStat3Sub: 'بيئة تعليمية ثنائية اللغة',

      // 03. About FEKRA
      aboutEyebrow: 'عن أكاديمية فِكرة',
      aboutTitle: 'أكثر من مجرد تعلم. عالم من الإمكانات.',
      aboutLead:
        'فِكرة مؤسسة تعليمية شاملة تخدم الأطفال واليافعين وطلاب الجامعات والبالغين، وتجمع بين التقوية الأكاديمية ومهارات الدراسة والتعليم الإبداعي والتصميم الجرافيكي والبرمجة والتكنولوجيا الرقمية.',
      aboutPhilosophyTitle: 'الفلسفة التعليمية',
      aboutPhilosophyText:
        'يزدهر الفضول حين يلتقي بالمنهجية الواضحة. نربط الفهم العميق بالتطبيق العملي لبناء تفكير مستقل وواثق.',
      aboutMissionTitle: 'رسالتنا',
      aboutMissionText:
        'تمكين المتعلمين في كل مرحلة بدعم أكاديمي منظم وإبداع بصري وإتقان رقمي عملي يلائم وتيرة كل متعلم.',
      aboutVisionTitle: 'رؤيتنا',
      aboutVisionText:
        'أن نكون نموذجاً موثوقاً في التعليم الحديث المتكامل حيث يتكامل الرسوخ الأكاديمي مع مهارات المستقبل.',
      aboutValuesTitle: 'قيمنا',
      aboutValuesText:
        'الشغف بالمعرفة، إتقان الحرفة، الاستخدام الواعي للتكنولوجيا، والاهتمام الحقيقي بتطور كل طالب.',
      pillar1Title: 'تعليم عالي الجودة',
      pillar1Desc: 'مناهج منظمة وأساليب واضحة وتقييم مستمر يركز على الفهم الحقيقي.',
      pillar2Title: 'الإبداع',
      pillar2Desc: 'التفكير التصميمي والتعبير البصري وحل المشكلات في صميم كل تجربة.',
      pillar3Title: 'مهارات المستقبل',
      pillar3Desc: 'إعداد عملي في البرمجة والروبوتات والثقافة الرقمية والذكاء الاصطناعي.',

      // 04. Our Programs
      programsEyebrow: 'برامجنا',
      programsTitle: 'استكشف. اكتشف. طوّر إمكاناتك.',
      programsSubtitle:
        'أربعة مسارات ذات شخصية متفردة مصممة للأطفال واليافعين وطلاب الجامعات والمهنيين.',
      programExploreBtn: 'استكشف البرنامج',
      programRegisterDirectBtn: 'سجّل في هذا البرنامج',
      programs: [
        {
          id: 'fekra-kids',
          variant: 'kids',
          badge: 'التأسيس والأعمار المبكرة',
          title: 'FEKRA KIDS',
          image: 'images/fekra-kids.jpg',
          imageAlt: 'أطفال يتعلمون الروبوتات والمهارات الأساسية في برنامج FEKRA Kids',
          shortDesc: 'دروس تقوية، قراءة وكتابة، رياضيات، مهارات دراسة، روبوتات، برمجة، وتعلم إبداعي.',
          overview: 'مصمم لبناء أساس دراسي متين بالتوازي مع تنمية الشغف بالمنطق والروبوتات والتفكير الإبداعي المبكر.',
          topics: [
            'الدعم الدراسي ومتابعة الواجبات',
            'القراءة والكتابة وإتقان الرياضيات',
            'مهارات التنظيم والدراسة الفعالة',
            'مدخل إلى الروبوتات والبرمجة والتعلم الإبداعي'
          ]
        },
        {
          id: 'fekra-digital',
          variant: 'digital',
          badge: 'التكنولوجيا والأنظمة',
          title: 'FEKRA DIGITAL',
          image: 'images/fekra-tech.jpg',
          imageAlt: 'متعلمون يعملون على البرمجة ودوائر الروبوتات في مختبر FEKRA Digital',
          shortDesc: 'البرمجة، الذكاء الاصطناعي، الروبوتات، مهارات الحاسوب، والثقافة الرقمية.',
          overview: 'يؤهل اليافعين والمهتمين بالتقنية ببناء تفكير برمجي حقيقي وتطبيقات الروبوتات والوعي بالذكاء الاصطناعي.',
          topics: [
            'أساسيات البرمجة والخوارزميات',
            'مفاهيم والوعي بالذكاء الاصطناعي',
            'تطبيقات الروبوتات والحساسات',
            'مهارات الحاسوب والثقافة الرقمية'
          ]
        },
        {
          id: 'fekra-creative',
          variant: 'creative',
          badge: 'الاستوديو والفن البصري',
          title: 'FEKRA CREATIVE',
          image: 'images/fekra-creative.jpg',
          imageAlt: 'استوديو التصميم الجرافيكي والهوية البصرية في FEKRA Creative',
          shortDesc: 'التصميم الجرافيكي، Photoshop، Illustrator، العلامات التجارية، والتواصل البصري.',
          overview: 'مسار عملي بأسلوب استوديو لتعلم التكوين البصري وأدوات التصميم الاحترافية وبناء الهويات البصرية.',
          topics: [
            'Adobe Photoshop ومعالجة الصور',
            'Adobe Illustrator والرسم المتجهي',
            'بناء العلامات التجارية والهوية البصرية',
            'التواصل البصري وتنفيذ المشاريع'
          ]
        },
        {
          id: 'fekra-professional',
          variant: 'professional',
          badge: 'الجامعات والمسار المهني',
          title: 'FEKRA PROFESSIONAL',
          image: 'images/fekra-hero.jpg',
          imageAlt: 'طلاب جامعات ومدربون يتعاونون في مسار FEKRA Professional',
          shortDesc: 'دعم البرمجة الجامعية، تدريب التصميم الجرافيكي، المهارات الرقمية، والتطوير المهني.',
          overview: 'إرشاد متخصص لطلاب الجامعات والمهنيين الساعين إلى عمق تقني وإبداعي يواكب سوق العمل.',
          topics: [
            'دعم مواد البرمجة على المستوى الجامعي',
            'تدريب تطبيقي متقدم في التصميم الجرافيكي',
            'المهارات الرقمية الحديثة للعمل',
            'برامج التطوير المهني المنظم'
          ]
        }
      ],

      // 05. Academic Support
      academicEyebrow: 'الدعم الأكاديمي',
      academicTitle: 'ابنِ أساساً قوياً. حقّق إنجازاً أكبر.',
      academicDesc:
        'مرافقة دراسية هادئة ومنهجية ترسخ فهم المواد، وتنظم الوقت والمذاكرة، وتُعدّ الطالب بثقة للاختبارات.',
      academicItems: [
        { num: '01', title: 'التقوية المدرسية', desc: 'شرح منظم يواكب المناهج الدراسية ويراعي وتيرة كل طالب.' },
        { num: '02', title: 'متابعة الواجبات', desc: 'إشراف يومي هادئ يعزز الفهم والاعتماد على النفس.' },
        { num: '03', title: 'تعزيز المواد الدراسية', desc: 'مراجعة مركزة لمعالجة نقاط الضعف وبناء التمكن المبكر.' },
        { num: '04', title: 'الاستعداد للاختبارات', desc: 'استراتيجيات مراجعة ونماذج تدريبية تخفف قلق الامتحانات.' },
        { num: '05', title: 'القراءة والكتابة', desc: 'تطوير الفهم القرائي ودقة التعبير والمهارات اللغوية.' },
        { num: '06', title: 'الرياضيات', desc: 'وضوح المفاهيم والتفكير المنطقي وحل المسائل بثبات.' },
        { num: '07', title: 'تخطيط الدراسة', desc: 'خطط مذاكرة أسبوعية عملية وأساليب تدوين فعالة.' },
        { num: '08', title: 'إدارة الوقت ومهارات المفكرة', desc: 'عادات تنظيم يومية واستخدام المفكرة الدراسية لانضباط وتوازن أفضل.' }
      ],

      // 06. Technology & Innovation
      techEyebrow: 'التكنولوجيا والابتكار',
      techTitle: 'افهم التكنولوجيا. اصنع المستقبل.',
      techDesc:
        'في مختبرات فِكرة التقنية ينتقل المتعلم من مجرد استخدام التكنولوجيا إلى ابتكار البرمجيات والروبوتات والأنظمة الذكية.',
      techItems: [
        { id: 'coding', tag: 'التأسيس', title: 'البرمجة (Coding)', desc: 'التفكير الخوارزمي وبناء المنطق البرمجي وتفكيك المشكلات بأسلوب عملي.' },
        { id: 'scratch', tag: 'المنطق التفاعلي', title: 'Scratch', desc: 'برمجة مرئية تفاعلية للناشئة لبناء القصص والألعاب والمحاكاة.' },
        { id: 'python', tag: 'لغة أساسية', title: 'Python', desc: 'لغة برمجة حديثة وواضحة لبناء الأساس البرمجي والتفكير التحليلي.' },
        { id: 'web', tag: 'بناء الويب', title: 'تطوير الويب', desc: 'تطوير واجهات ومواقع متجاوبة باستخدام HTML و CSS و JavaScript.' },
        { id: 'robotics', tag: 'مختبر الأجهزة', title: 'الروبوتات', desc: 'العمل على المتحكمات والحساسات والتركيب الميكانيكي والحلول الذكية.' },
        { id: 'ai', tag: 'الأنظمة الذكية', title: 'الوعي بالذكاء الاصطناعي', desc: 'فهم مبادئ الذكاء الاصطناعي وتوظيفه بوعي ومسؤولية.' },
        { id: 'workshops', tag: 'تطبيق عملي', title: 'ورش التكنولوجيا التطبيقية', desc: 'جلسات مختبرية عملية تحول الأفكار النظرية إلى نماذج ملموسة.' }
      ],

      // 07. Graphic Design & Creative Learning
      creativeEyebrow: 'التصميم الجرافيكي والتعلم الإبداعي',
      creativeTitle: 'حوّل أفكارك إلى تجارب بصرية مؤثرة.',
      creativeDesc:
        'بيئة استوديو فنية تجمع بين دقة أدوات التصميم والقدرة على السرد البصري وبناء ملف أعمال حقيقي.',
      creativeShowcaseTitle1: 'نموذج هوية بصرية',
      creativeShowcaseSub1: 'أنظمة الشعارات والشبكات والخطوط',
      creativeShowcaseTitle2: 'تصميم تحريري وحملات',
      creativeShowcaseSub2: 'تخطيطات رقمية وتناسق بصري',
      creativeItems: [
        { num: '01', title: 'Photoshop', desc: 'الدمج الإبداعي وتعديل الصور وضبط الألوان والإنتاج الرقمي المتقن.' },
        { num: '02', title: 'Illustrator', desc: 'الرسم المتجهي الدقيق والشعارات الهندسية والملفات الجاهزة للطباعة.' },
        { num: '03', title: 'العلامات التجارية (Branding)', desc: 'بناء العلامة التجارية من الفكرة واللوحات الإلهامية إلى النظام الكامل.' },
        { num: '04', title: 'الهوية البصرية', desc: 'تدرج الخطوط ولوحات الألوان المتزنة ولغة التصميم المتفردة.' },
        { num: '05', title: 'تصميم منصات التواصل', desc: 'محتوى بصري متناسق وواضح يخدم الرسالة الرقمية.' },
        { num: '06', title: 'بناء ملف الأعمال (Portfolio)', desc: 'إعداد مشاريع تطبيقية منتقاة تهيئ المتدرب للجامعة أو العمل.' }
      ],

      // 08. Seasonal Academy
      seasonalEyebrow: 'الأكاديمية الموسمية',
      seasonalTitle: 'زخم تعليمي متجدد على مدار العام',
      seasonalDesc:
        'مساران موسميان بتصميم بصري متمايز يواكبان العام الدراسي وعطلة الصيف.',
      winterLabel: 'انضباط العام الدراسي',
      winterTitle: 'الأكاديمية الشتوية',
      winterDesc:
        'دعم أكاديمي منتظم، ودروس تقوية، ومهارات دراسة، ودورات منظمة تواكب الفصول الدراسية.',
      winterPoints: [
        'دعم أكاديمي منتظم لمختلف المواد الدراسية',
        'دروس تقوية موجهة ومرافقة في الواجبات',
        'مهارات التنظيم الدراسي والاستعداد للاختبارات',
        'دورات فصلية منظمة في التكنولوجيا والتصميم'
      ],
      winterCta: 'سجّل في الأكاديمية الشتوية',
      summerLabel: 'اكتشاف وتطبيق مكثف',
      summerTitle: 'الأكاديمية الصيفية',
      summerDesc:
        'مخيمات تعليمية، روبوتات، أنشطة إبداعية، برمجة، علوم، وورش عمل مكثفة تمنح الصيف معنى وابتكاراً.',
      summerPoints: [
        'مخيمات تعليمية وتحديات جماعية ملهمة',
        'مختبرات الروبوتات والبرمجة والتجارب العلمية',
        'استوديوهات التصميم والفنون الإبداعية',
        'ورش عمل مكثفة وعروض ختامية للمشاريع'
      ],
      summerCta: 'سجّل في الأكاديمية الصيفية',

      // 09. Why FEKRA
      whyEyebrow: 'لماذا فِكرة؟',
      whyTitle: 'تعلم هادف. ونمو بثقة.',
      whySubtitle:
        'صُممت كل تفاصيل التجربة في فِكرة لدعم التقدم الملموس وبناء ثقة المتعلم.',
      whyItems: [
        { num: '01', title: 'مجموعات تعليمية صغيرة', desc: 'أعداد مدروسة تمنح كل متعلم اهتماماً فردياً ومشاركة فعالة.' },
        { num: '02', title: 'تعليم عملي تطبيقي', desc: 'تتحول المفاهيم إلى مهارات راسخة عبر المختبرات والمشاريع.' },
        {
          num: '03',
          title: 'متابعة فردية للتقدم',
          desc: 'تقييمات شهرية منظمة ولوحة متابعة واضحة تطلع الطالب وولي الأمر على التطور.',
          linkText: 'فتح لوحة متابعة الطلاب ←',
          linkHref: '/tracker'
        },
        { num: '04', title: 'معلمون ومدربون مؤهلون', desc: 'كادر تعليمي يجمع بين الكفاءة العلمية والوضوح والالتزام التربوي.' },
        { num: '05', title: 'برامج لمختلف الأعمار', desc: 'مسارات متدرجة تلائم الأطفال واليافعين وطلاب الجامعات والبالغين.' },
        { num: '06', title: 'بيئة تعليمية داعمة', desc: 'مساحات هادئة وملهمة تشجع على التركيز والفضول والإبداع.' }
      ],

      // 10. Student Projects & Activities
      galleryEyebrow: 'مشاريع الطلاب والأنشطة',
      galleryTitle: 'داخل تجربة التعلم في فِكرة',
      gallerySubtitle:
        'لمحات بصرية من الورش العملية واستوديوهات التصميم ومختبرات الروبوتات والتعلم التعاوني.',
      galleryItems: [
        {
          span: 'wide',
          image: 'images/fekra-hero.jpg',
          category: 'تجارب تعليمية',
          title: 'التعلم التعاوني بإشراف المدرب',
          caption: 'جلسات توجيه في مجموعات صغيرة ضمن بيئة هادئة ومشرقة.'
        },
        {
          span: 'tall',
          image: 'images/fekra-creative.jpg',
          category: 'أعمال إبداعية',
          title: 'صياغة الهوية البصرية والتصميم',
          caption: 'تطبيقات الأنظمة الهندسية والألوان وبناء ملفات الأعمال.'
        },
        {
          span: 'standard',
          image: 'images/fekra-tech.jpg',
          category: 'أنشطة تكنولوجية',
          title: 'نماذج الروبوتات والبرمجة',
          caption: 'ربط الدوائر الذكية مع كتابة الشيفرات البرمجية العملية.'
        },
        {
          span: 'standard',
          image: 'images/fekra-kids.jpg',
          category: 'مشاريع الطلبة',
          title: 'تحديات التأسيس والعلوم',
          caption: 'تنمية التفكير المنطقي والمهارات الأساسية بأسلوب تفاعلي.'
        },
        {
          span: 'wide',
          image: 'images/fekra-summer.jpg',
          category: 'ورش العمل',
          title: 'ورش الابتكار والعمل الجماعي',
          caption: 'اختبار النماذج الهندسية ضمن المخيمات والأنشطة الفصلية.'
        },
        {
          span: 'standard',
          image: 'images/fekra-about.jpg',
          category: 'مهارات الدراسة',
          title: 'التخطيط الدراسي وإدارة المفكرة',
          caption: 'ترسيخ الانضباط اليومي والاستعداد المنظم للاختبارات.'
        }
      ],

      // 11. Testimonials (Authentic Placeholders Only)
      testimonialsEyebrow: 'آراء مجتمع فِكرة',
      testimonialsTitle: 'آراء الطلبة وأولياء الأمور',
      testimonialsSubtitle:
        'مساحات مخصصة لإضافة آراء حقيقية وموثقة عبر ملف fekra-content.js دون أي اقتباسات أو أسماء مُختلقة.',
      testimonials: [
        {
          quote: '[نموذج رأي ولي أمر موثق – مساحة مخصصة لإضافة تقييم حقيقي حول التقدم الأكاديمي ومهارات الدراسة والتواصل.]',
          author: '[اسم ولي الأمر – قابل للتعديل]',
          role: '[ولي أمر • حقل قابل للتعديل]'
        },
        {
          quote: '[نموذج رأي طالب موثق – مساحة مخصصة لإضافة انطباع حقيقي حول دروس البرمجة أو الروبوتات أو التصميم.]',
          author: '[اسم الطالب – قابل للتعديل]',
          role: '[مشارك في فِكرة • حقل قابل للتعديل]'
        },
        {
          quote: '[نموذج رأي الدعم الأكاديمي – مساحة مخصصة لإضافة رأي حقيقي حول الاستعداد للاختبارات والمتابعة الفردية.]',
          author: '[اسم الطالب / ولي الأمر – قابل للتعديل]',
          role: '[الدعم الأكاديمي • حقل قابل للتعديل]'
        },
        {
          quote: '[نموذج رأي متدرب جامعي / مهني – مساحة مخصصة لإضافة تقييم حقيقي حول التدريب والتطوير المهني.]',
          author: '[اسم المتدرب – قابل للتعديل]',
          role: '[FEKRA Professional • حقل قابل للتعديل]'
        }
      ],

      // 12. Registration
      regEyebrow: 'القبول والتسجيل',
      regTitle: 'فصلك القادم يبدأ من هنا.',
      regDesc:
        'أرسل طلب التسجيل أدناه، وسيتولى فريق القبول تنسيق تحديد المستوى وتأكيد المواعيد المناسبة مباشرة.',
      regNoteTitle: 'تسجيل مرن وواضح',
      regNoteItems: [
        'مفتوح للأطفال واليافعين وطلاب الجامعات والبالغين',
        'توجيه مناسب حسب العمر والمستوى التعليمي',
        'تأكيد مباشر عبر الهاتف أو واتساب'
      ],
      regDirectWhatsappLabel: 'تفضل التواصل المباشر؟',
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
        'شكراً لتواصلك مع أكاديمية فِكرة! تم تسجيل طلبك، وسيتواصل معك فريقنا لتأكيد التفاصيل والمواعيد.',
      regResetBtn: 'إرسال طلب آخر',
      regWhatsappBtn: 'إرسال ملخص الطلب عبر واتساب',

      // 13. Contact
      contactEyebrow: 'تواصل معنا',
      contactTitle: 'زُر أكاديمية فِكرة أو تواصل معنا',
      contactDesc:
        'استخدم الحقول القابلة للتعديل في ملف fekra-content.js لإضافة الهاتف الرسمي وواتساب وخريطة الموقع وساعات العمل.',
      contactPhoneLabel: 'الهاتف',
      contactEmailLabel: 'البريد الإلكتروني',
      contactAddressLabel: 'الموقع',
      contactHoursLabel: 'ساعات العمل',
      contactWhatsappBtn: 'تواصل عبر واتساب',
      contactWhatsappNotice: 'رقم واتساب قابل للتعديل في ملف fekra-content.js (تُستخدم قيمة افتراضية حالياً).',
      mapPlaceholderTitle: 'مساحة خريطة الموقع التفاعلية',
      mapPlaceholderDesc: 'أضف رابط تضمين خرائط Google في FEKRA_CONFIG.contact.mapEmbedUrl لعرض الخريطة المباشرة.',

      // 14. Footer & Newsletter
      footerIntro:
        'أكاديمية حديثة للتعلم والتكنولوجيا تجمع بين الرسوخ الأكاديمي والتصميم الإبداعي ومهارات المستقبل الرقمية.',
      footerNavTitle: 'روابط سريعة',
      footerProgramsTitle: 'البرامج',
      footerContactTitle: 'التواصل',
      footerNewsletterTitle: 'نشرة الأكاديمية',
      footerNewsletterDesc: 'اشترك لتصلك مواعيد البرامج الموسمية وورش العمل القادمة.',
      newsletterPlaceholder: 'أدخل بريدك الإلكتروني',
      newsletterBtn: 'اشتراك',
      newsletterSuccess: 'تم الاشتراك بنجاح! شكراً لاهتمامك بأخبار فِكرة.',
      newsletterError: 'يرجى إدخال بريد إلكتروني صحيح.',
      footerRights: 'أكاديمية فِكرة للتعلم والتكنولوجيا. جميع الحقوق محفوظة.',
      footerEditableNote: 'محتوى وإعدادات قابلة للتعديل عبر fekra-content.js'
    }
  }
};
