$(document).ready(function () {
    const RECIPIENT_EMAIL = 'your-email@example.com';
    const htmlEl = $('html');
    const savedTheme = localStorage.getItem('portfolioTheme') || 'light';
    let currentLang = localStorage.getItem('portfolioLang') || 'ar';

    const canvas = document.getElementById('constellationCanvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let particles = [];

    function resizeCanvas() {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const count = Math.min(48, Math.max(20, Math.floor((canvas.width * canvas.height) / 36000)));
        particles = Array.from({ length: count }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45,
            r: Math.random() * 2 + 1.2
        }));
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    (function animateParticles() {
        if (ctx && canvas) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const isDark = htmlEl.attr('data-bs-theme') === 'dark';
            const dotColor = isDark ? 'rgba(56, 189, 248, 0.42)' : 'rgba(13, 110, 253, 0.28)';
            const lineColor = isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(13, 110, 253, 0.11)';

            particles.forEach((p, idx) => {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = dotColor;
                ctx.fill();

                for (let j = idx + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const d = Math.hypot(p.x - q.x, p.y - q.y);
                    if (d < 125) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = lineColor;
                        ctx.lineWidth = 1 - d / 125;
                        ctx.stroke();
                    }
                }
            });
        }
        requestAnimationFrame(animateParticles);
    })();

    const translations = {
        ar: {
            pageTitle: 'عبداللطيف أحمد سالم باشول',
            brandName: 'عبداللطيف باشول',
            menuAria: 'القائمة',
            navAbout: 'نبذة عني',
            navCourses: 'المقررات',
            navSchedule: 'الجدول',
            navContact: 'الإرسال',
            darkMode: 'الوضع الليلي',
            lightMode: 'الوضع النهاري',
            langBtn: 'English',
            typedName: 'عبداللطيف أحمد سالم باشول',
            aboutTitle: 'نبذة عني',
            aboutDesc: 'أنا عبداللطيف أحمد سالم باشول من وادي دوعن أدرس في جامعة العرب بالمكلا تخصصي ذكاء اصطناعي مستوى الثالث.',
            skillsTitle: 'المهارات',
            skillsDesc1: 'العمل على مشاريع برمجية متعددة وتطوير واجهات المستخدم ونظم قواعد البيانات.',
            skillsDesc2: 'ولدي خبرة انتاج المحتوى الرقمي والائتمتة الذكية في تعلم النماذج عبر لغة Python وتطوير الويب وهندسة الشبكات ومعالجة الصور الرقمية عبر MATLAB، التوسع في مجالات تعلم الآلة والرؤية الحاسوبية لبناء حلول تقنية تخدم المجتمع والتعلم العميق الشبكات العصبية CNN، مع العمل على Jupyter وVS Code وGitHub.',
            flipTitle: 'اضغط لقلب الدائرة',
            flipAria: 'قلب دائرة الصورة الشخصية',
            frontAlt: 'الصورة الأمامية لعبداللطيف باشول',
            backAlt: 'الصورة الخلفية لعبداللطيف باشول',
            flipPhoto: 'أقلب الصورة',
            fullNameDisplay: 'عبداللطيف أحمد سالم باشول',
            coursesSectionTitle: 'واجهات المقررات والمهارات',
            prevBtn: 'السابق',
            nextBtn: 'التالي',
            whatILearned: 'ماذا تعلمت هنا؟',
            keyHighlights: 'أبرز ما تعلمته وطبقته:',
            academicTitle: 'المؤهلات والخلفية الأكاديمية',
            academicSubtitle: 'جدول يوضح مساري التعليمي والمراحل الأكاديمية التي أعمل عليها:',
            thStage: 'المرحلة الدراسية',
            thMajor: 'التخصص / المجال',
            thInstitution: 'المؤسسة التعليمية',
            thYear: 'السنة / المستوى',
            tdBach: 'البكالوريوس',
            tdBachMajor: 'الذكاء الاصطناعي (AI)',
            tdBachInst: 'جامعة العرب',
            tdBachLevel: 'المستوى الثالث',
            tdHigh: 'الثانوية العامة',
            tdHighMajor: 'القسم العلمي',
            tdHighInst: 'وادي دوعن، حضرموت',
            tdHighLevel: 'ممتاز',
            tdCourses: 'دورات وتطبيقات',
            tdCoursesMajor: 'تعلم الآلة، CNN، MATLAB، الويب، Jupyter، VS Code، وGitHub',
            tdCoursesInst: 'تطبيقات عملية وذاتية',
            tdCoursesLevel: 'مستمر',
            contactTitle: 'الإرسال والتواصل',
            contactSubtitle: 'أرسل رسالتك مباشرة إلى البريد الإلكتروني عبر النموذج التالي',
            labelName: 'الاسم الكامل',
            phName: 'اكتب اسمك الكامل',
            errName: 'يرجى إدخال 3 أحرف على الأقل.',
            labelEmail: 'البريد الإلكتروني',
            errEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
            labelSubject: 'الموضوع',
            optDefault: 'اختر موضوع الرسالة...',
            optProject: 'مشاريع برمجية',
            optAcademic: 'استفسار أكاديمي',
            optOther: 'تواصل عام',
            errSubject: 'يرجى اختيار موضوع الرسالة.',
            labelMessage: 'الرسالة',
            phMessage: 'اكتب رسالتك هنا (15 حرفاً على الأقل)...',
            charMin: '/ 15 حرف كحد أدنى',
            submitBtn: 'إرسال',
            scrollTopLabel: 'العودة إلى الأعلى',
            errMsgShort: (rem) => `يرجى إدخال 15 حرفاً على الأقل (متبقي ${rem} أحرف).`,
            formSuccess: 'تم تجهيز رسالتك وفتح تطبيق البريد الإلكتروني للإرسال.',
            mailName: 'الاسم',
            mailEmail: 'البريد الإلكتروني',
            mailSubject: 'الموضوع',
            mailMessage: 'الرسالة'
        },
        en: {
            pageTitle: 'Abdullatif Ahmed Salem Bashoul',
            brandName: 'Abdullatif Bashoul',
            menuAria: 'Menu',
            navAbout: 'About',
            navCourses: 'Courses',
            navSchedule: 'Academic',
            navContact: 'Contact',
            darkMode: 'Dark Mode',
            lightMode: 'Light Mode',
            langBtn: 'العربية',
            typedName: 'Abdullatif Ahmed Salem Bashoul',
            aboutTitle: 'About Me',
            aboutDesc: 'I am Abdullatif Ahmed Salem Bashoul from Wadi Doan, studying Artificial Intelligence (Level 3) at Al-Arab University in Mukalla.',
            skillsTitle: 'Skills',
            skillsDesc1: 'Working on diverse software projects, user interface (UI) development, and database systems.',
            skillsDesc2: 'Experienced in digital content creation, intelligent automation, model training using Python, web development, network engineering, and digital image processing via MATLAB. Expanding into Machine Learning, Computer Vision, and Deep Learning (CNNs) to build impactful tech solutions, utilizing Jupyter, VS Code, and GitHub.',
            flipTitle: 'Click to flip avatar',
            flipAria: 'Flip profile picture circle',
            frontAlt: 'Front photo of Abdullatif Bashoul',
            backAlt: 'Back photo of Abdullatif Bashoul',
            flipPhoto: 'Flip Photo',
            fullNameDisplay: 'Abdullatif Ahmed Salem Bashoul',
            coursesSectionTitle: 'Courses & Skills Interfaces',
            prevBtn: 'Previous',
            nextBtn: 'Next',
            whatILearned: 'What did I learn here?',
            keyHighlights: 'Key Takeaways & Applications:',
            academicTitle: 'Qualifications & Academic Background',
            academicSubtitle: 'A table outlining my educational path and academic stages:',
            thStage: 'Academic Stage',
            thMajor: 'Major / Field',
            thInstitution: 'Institution',
            thYear: 'Year / Level',
            tdBach: "Bachelor's Degree",
            tdBachMajor: 'Artificial Intelligence (AI)',
            tdBachInst: 'Al-Arab University',
            tdBachLevel: 'Level 3',
            tdHigh: 'High School',
            tdHighMajor: 'Science Track',
            tdHighInst: 'Wadi Doan, Hadhramaut',
            tdHighLevel: 'Excellent',
            tdCourses: 'Courses & Practice',
            tdCoursesMajor: 'Machine Learning, CNN, MATLAB, Web, Jupyter, VS Code & GitHub',
            tdCoursesInst: 'Practical & Self-Paced',
            tdCoursesLevel: 'Ongoing',
            contactTitle: 'Send & Contact',
            contactSubtitle: 'Send your message directly via email using the form below',
            labelName: 'Full Name',
            phName: 'Enter your full name',
            errName: 'Please enter at least 3 characters.',
            labelEmail: 'Email Address',
            errEmail: 'Please enter a valid email address.',
            labelSubject: 'Subject',
            optDefault: 'Select a message subject...',
            optProject: 'Software Projects',
            optAcademic: 'Academic Inquiry',
            optOther: 'General Contact',
            errSubject: 'Please select a subject.',
            labelMessage: 'Message',
            phMessage: 'Write your message here (at least 15 characters)...',
            charMin: '/ 15 characters minimum',
            submitBtn: 'Send',
            scrollTopLabel: 'Back to Top',
            errMsgShort: (rem) => `Please enter at least 15 characters (${rem} characters remaining).`,
            formSuccess: 'Your message has been prepared and your email client was opened.',
            mailName: 'Name',
            mailEmail: 'Email',
            mailSubject: 'Subject',
            mailMessage: 'Message'
        }
    };

    let activeNameText = translations[currentLang].typedName;
    let nIdx = 0, nDel = false;
    (function typeName() {
        $('#typedName').text(activeNameText.substring(0, nDel ? --nIdx : ++nIdx));
        let delay = nDel ? 60 : 100;
        if (!nDel && nIdx === activeNameText.length) { nDel = true; delay = 1800; }
        else if (nDel && nIdx === 0) { nDel = false; delay = 400; }
        setTimeout(typeName, delay);
    })();

    function applyTheme(theme) {
        htmlEl.attr('data-bs-theme', theme);
        const t = translations[currentLang];
        $('#themeIcon').toggleClass('bi-moon-stars-fill', theme === 'light').toggleClass('bi-sun-fill', theme === 'dark');
        $('#themeText').text(theme === 'dark' ? t.lightMode : t.darkMode);
    }

    const navbarCollapseEl = document.getElementById('navbarNav');
    const togglerBtn = $('.navbar-toggler');
    if (navbarCollapseEl) {
        navbarCollapseEl.addEventListener('show.bs.collapse', () => togglerBtn.addClass('is-menu-open'));
        navbarCollapseEl.addEventListener('hide.bs.collapse', () => togglerBtn.removeClass('is-menu-open'));
    }

    function toggleAvatar() { $('#flipAvatar').toggleClass('is-flipped'); }
    $('#flipAvatar, #flipAvatarBtn').on('click', toggleAvatar);
    $('#flipAvatar').on('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleAvatar(); }
    });

    $(document).on('pointerdown', '.touchable-box', function () { $(this).addClass('is-touched-tint'); });
    $(document).on('pointerup pointercancel pointerleave', '.touchable-box', function () { $(this).removeClass('is-touched-tint'); });

    $(document).on('mousemove', '.tilt-card', function (e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotY = ((x / rect.width) - 0.5) * 7;
        const rotX = (0.5 - (y / rect.height)) * 7;
        this.style.setProperty('--gx', `${x}px`);
        this.style.setProperty('--gy', `${y}px`);
        this.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    });
    $(document).on('mouseleave', '.tilt-card', function () { this.style.transform = ''; });

    $(document).on('mousemove', '.magnetic-btn', function (e) {
        const rect = this.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
        this.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    $(document).on('mouseleave', '.magnetic-btn', function () { this.style.transform = ''; });

    const courses = {
        dl: {
            name: 'Deep Learning',
            theme: 'course-theme-dl',
            icon: 'bi-bounding-box-circles',
            badge: { ar: 'واجهة Deep Learning', en: 'Deep Learning Interface' },
            summary: {
                ar: 'في Deep Learning تعلمت بناء وتدريب الشبكات العصبية والشبكات العصبية الالتفافية CNN لتطبيقات الرؤية الحاسوبية وتصنيف البيانات وتقييم النتائج.',
                en: 'In Deep Learning, I learned to build and train neural networks and Convolutional Neural Networks (CNNs) for computer vision applications, data classification, and result evaluation.'
            },
            points: {
                ar: ['فهم الشبكات العصبية والشبكات العصبية الالتفافية CNN.', 'تجهيز البيانات والصور وتدريب النماذج عبر Python.', 'متابعة الأداء وتقييم دقة النموذج.'],
                en: ['Understanding neural networks and Convolutional Neural Networks (CNNs).', 'Preparing datasets and images and training models via Python.', 'Monitoring performance and evaluating model accuracy.']
            }
        },
        ml: {
            name: 'Machine Learning',
            theme: 'course-theme-ml',
            icon: 'bi-graph-up-arrow',
            badge: { ar: 'واجهة Machine Learning', en: 'Machine Learning Interface' },
            summary: {
                ar: 'في Machine Learning تعلمت تجهيز البيانات وتدريب النماذج عبر لغة Python ومقارنة الخوارزميات لبناء حلول ذكية للتصنيف والتنبؤ.',
                en: 'In Machine Learning, I learned data preprocessing, model training using Python, and comparing algorithms to build intelligent classification and prediction solutions.'
            },
            points: {
                ar: ['تنظيف البيانات وهندسة الخصائص.', 'بناء نماذج التصنيف والتنبؤ عبر Python.', 'اختبار النتائج والتحقق من صحة النموذج.'],
                en: ['Data cleaning and feature engineering.', 'Building classification and prediction models in Python.', 'Testing results and validating model performance.']
            }
        },
        matlab: {
            name: 'MATLAB',
            theme: 'course-theme-matlab',
            icon: 'bi-calculator',
            badge: { ar: 'واجهة MATLAB', en: 'MATLAB Interface' },
            summary: {
                ar: 'في MATLAB تعلمت معالجة الصور الرقمية عبر MATLAB والعمل مع المصفوفات والعمليات الحسابية والرسوم البيانية وتحسين الصور.',
                en: 'In MATLAB, I learned digital image processing, working with matrices, mathematical computations, plotting graphs, and image enhancement.'
            },
            points: {
                ar: ['معالجة الصور الرقمية وتطبيق المرشحات في MATLAB.', 'العمليات على المصفوفات والتمثيل البياني.', 'تحليل النتائج وتحسين وضوح الصور.'],
                en: ['Digital image processing and applying filters in MATLAB.', 'Matrix operations and graphical visualization.', 'Analyzing results and enhancing image clarity.']
            }
        },
        db: {
            name: 'Databases',
            theme: 'course-theme-db',
            icon: 'bi-server',
            badge: { ar: 'واجهة Databases', en: 'Databases Interface' },
            summary: {
                ar: 'في Databases تعلمت تصميم نظم قواعد البيانات وبناء الجداول والعلاقات وتنظيم البيانات وكتابة الاستعلامات لحفظ البيانات واسترجاعها.',
                en: 'In Databases, I learned to design database systems, build tables and relationships, organize data, and write queries to store and retrieve information.'
            },
            points: {
                ar: ['تصميم الجداول وتحديد العلاقات والمفاتيح.', 'تنظيم البيانات ومنع التكرار.', 'كتابة استعلامات SQL للبحث والتحديث.'],
                en: ['Designing tables and defining relationships and keys.', 'Organizing data and preventing redundancy.', 'Writing SQL queries for searching and updating records.']
            }
        },
        algo: {
            name: 'Algorithms',
            theme: 'course-theme-algo',
            icon: 'bi-shuffle',
            badge: { ar: 'واجهة Algorithms', en: 'Algorithms Interface' },
            summary: {
                ar: 'في Algorithms تعلمت صياغة الخوارزميات لحل المشكلات البرمجية وتطبيق خوارزميات البحث والترتيب والمسارات ومقارنة الكفاءة.',
                en: 'In Algorithms, I learned to formulate algorithms for problem-solving, implement search, sorting, and pathfinding algorithms, and compare efficiency.'
            },
            points: {
                ar: ['تحليل المشكلة وبناء خطوات خوارزمية واضحة.', 'تطبيق خوارزميات البحث والترتيب والمسارات.', 'مقارنة كفاءة التنفيذ وتطوير الحل.'],
                en: ['Analyzing problems and constructing clear algorithmic steps.', 'Applying search, sorting, and pathfinding algorithms.', 'Comparing execution efficiency and optimizing solutions.']
            }
        },
        web: {
            name: 'HTML, CSS & JavaScript',
            theme: 'course-theme-web',
            icon: 'bi-filetype-html',
            badge: { ar: 'واجهة HTML, CSS & JavaScript', en: 'HTML, CSS & JavaScript Interface' },
            summary: {
                ar: 'في HTML, CSS & JavaScript تعلمت تطوير الويب وتطوير واجهات المستخدم المتجاوبة وإضافة الحركة والتفاعل والتحقق من المدخلات.',
                en: 'In HTML, CSS & JavaScript, I learned web development, building responsive user interfaces, adding animations and interactivity, and input validation.'
            },
            points: {
                ar: ['بناء الصفحات وتطوير واجهات المستخدم بـ HTML وCSS.', 'تنسيق الواجهات وتجاوبها مع الشاشات.', 'إضافة الحركة والتفاعل والتحقق بـ JavaScript.'],
                en: ['Structuring pages and building UIs with HTML & CSS.', 'Styling layouts and ensuring screen responsiveness.', 'Adding motion, interactivity, and validation with JavaScript.']
            }
        },
        net: {
            name: 'Computer Networks',
            theme: 'course-theme-net',
            icon: 'bi-router',
            badge: { ar: 'واجهة Computer Networks', en: 'Computer Networks Interface' },
            summary: {
                ar: 'في Computer Networks تعلمت هندسة الشبكات وكيفية انتقال البيانات بين الأجهزة وعناوين IP وتوجيه الحزم وإدارة الاتصال الشبكي.',
                en: 'In Computer Networks, I learned network engineering, how data transfers between devices, IP addressing, packet routing, and network connection management.'
            },
            points: {
                ar: ['فهم نقل البيانات وطبقات الشبكة.', 'التعرف على عناوين IP وتوجيه البيانات.', 'متابعة الاتصال وفهم عمل الشبكات.'],
                en: ['Understanding data transmission and network layers.', 'Working with IP addressing and packet routing.', 'Monitoring connectivity and understanding network operations.']
            }
        },
        os: {
            name: 'Operating Systems (OS)',
            theme: 'course-theme-os',
            icon: 'bi-motherboard',
            badge: { ar: 'واجهة Operating Systems (OS)', en: 'Operating Systems (OS) Interface' },
            summary: {
                ar: 'في Operating Systems (OS) تعلمت كيف يدير نظام التشغيل العمليات والذاكرة والموارد وجدولة المهام وتنظيم الملفات.',
                en: 'In Operating Systems (OS), I learned how an OS manages processes, memory, hardware resources, task scheduling, and file organization.'
            },
            points: {
                ar: ['فهم دورة حياة العمليات وجدولة المعالج.', 'التعرف على إدارة الذاكرة وتنظيم الموارد.', 'فهم بنية نظام الملفات وعمل النظام.'],
                en: ['Understanding process lifecycles and CPU scheduling.', 'Learning memory management and resource allocation.', 'Understanding file system architecture and OS workflows.']
            }
        },
        cmd: {
            name: 'CMD',
            theme: 'course-theme-cmd',
            icon: 'bi-command',
            badge: { ar: 'واجهة CMD', en: 'CMD Interface' },
            summary: {
                ar: 'في CMD تعلمت التعامل مع سطر الأوامر للتنقل السريع وإدارة الملفات وتشغيل الأوامر وفحص الشبكة والأتمتة.',
                en: 'In CMD, I learned to use the command line for fast navigation, file management, executing commands, network diagnostics, and automation.'
            },
            points: {
                ar: ['التنقل بين المجلدات وإدارة الملفات بالأوامر.', 'فحص الشبكة ومتابعة الاتصال عبر CMD.', 'تشغيل الأوامر والسكربتات مباشرة.'],
                en: ['Navigating directories and managing files via commands.', 'Diagnosing networks and checking connectivity in CMD.', 'Executing commands and scripts directly.']
            }
        },
        jupyter: {
            name: 'Jupyter (Python)',
            theme: 'course-theme-jupyter',
            icon: 'bi-filetype-py',
            badge: { ar: 'واجهة Jupyter (Python)', en: 'Jupyter (Python) Interface' },
            summary: {
                ar: 'في Jupyter بلغة Python تعلمت كتابة وتشغيل الخلايا التفاعلية لتجربة النماذج وتحليل البيانات وعرض النتائج والرسوم خطوة بخطوة.',
                en: 'In Jupyter with Python, I learned to write and run interactive cells to experiment with models, analyze data, and visualize results step-by-step.'
            },
            points: {
                ar: ['تشغيل أكواد Python في خلايا تفاعلية منظمة.', 'تجربة البيانات والنماذج ومراجعة المخرجات فوراً.', 'توثيق الخطوات والرسوم البيانية بوضوح.'],
                en: ['Running Python code in organized interactive cells.', 'Testing datasets and models with immediate output feedback.', 'Documenting steps and charts clearly.']
            }
        },
        vscode: {
            name: 'VS Code',
            theme: 'course-theme-vscode',
            icon: 'bi-code-slash',
            badge: { ar: 'واجهة VS Code', en: 'VS Code Interface' },
            summary: {
                ar: 'في VS Code تعلمت إدارة ملفات المشاريع وكتابة الأكواد وتنسيقها واستخدام الإضافات وأدوات التطوير لتسريع العمل البرمجي.',
                en: 'In VS Code, I learned to manage project files, write and format code, and leverage extensions and developer tools to accelerate programming workflows.'
            },
            points: {
                ar: ['تنظيم ملفات المشاريع والعمل السريع في VS Code.', 'كتابة وتنسيق الأكواد ومتابعة الأخطاء.', 'الاستفادة من الإضافات وأدوات التطوير اليومية.'],
                en: ['Organizing project directories and navigating fast in VS Code.', 'Writing, formatting code, and debugging errors.', 'Utilizing extensions and daily developer tools.']
            }
        },
        github: {
            name: 'GitHub',
            theme: 'course-theme-github',
            icon: 'bi-github',
            badge: { ar: 'واجهة GitHub', en: 'GitHub Interface' },
            summary: {
                ar: 'في GitHub تعلمت رفع المشاريع وإدارة المستودعات وتتبع التعديلات وحفظ نسخ العمل ونشر المشاريع والصفحات.',
                en: 'In GitHub, I learned to push projects, manage repositories, track changes, maintain version history, and deploy projects and web pages.'
            },
            points: {
                ar: ['إنشاء المستودعات ورفع ملفات المشاريع إلى GitHub.', 'متابعة التعديلات وتحديث النسخ بشكل منظم.', 'مشاركة المشاريع ونشر الصفحات بسهولة.'],
                en: ['Creating repositories and pushing project files to GitHub.', 'Tracking revisions and updating versions systematically.', 'Sharing projects and deploying pages effortlessly.']
            }
        }
    };

    const keys = Object.keys(courses);
    const allThemes = keys.map((k) => courses[k].theme).join(' ');
    let activeKey = 'dl';

    function renderCourse(key, animate = true) {
        const c = courses[key];
        if (!c) return;
        activeKey = key;

        const stage = $('#activeCourseStage');
        const applyCourseContent = () => {
            stage.removeClass(allThemes).addClass(c.theme);
            $('#stageCourseIcon').attr('class', `bi ${c.icon}`);
            $('#stageCourseBadge').text(c.badge[currentLang]);
            $('#stageCourseName').text(c.name);
            $('#stageCourseSummary').text(c.summary[currentLang]);
            $('#stageCoursePoints').html(c.points[currentLang].map((p) => `<li>${p}</li>`).join(''));

            $('.course-tab').each(function () {
                const tKey = $(this).data('course');
                $(this).removeClass(allThemes + ' course-action-btn active').addClass(courses[tKey].theme);
                if (tKey === key) $(this).addClass('course-action-btn active');
            });

            stage.removeClass('course-switching');
        };

        if (animate) {
            stage.addClass('course-switching');
            setTimeout(applyCourseContent, 120);
        } else {
            applyCourseContent();
        }
    }

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('portfolioLang', lang);
        const isEn = lang === 'en';
        const t = translations[lang];

        htmlEl.attr('lang', isEn ? 'en' : 'ar').attr('dir', isEn ? 'ltr' : 'rtl');
        document.title = t.pageTitle;

        const bsCss = document.getElementById('bootstrapCss');
        if (bsCss) {
            bsCss.href = isEn
                ? 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css'
                : 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.rtl.min.css';
        }

        // ضبط هوامش الأيقونات والقوائم بين RTL و LTR
        $('#navbarList').toggleClass('me-auto', !isEn).toggleClass('ms-auto', isEn);
        $('#navControlsItem').toggleClass('me-lg-2', !isEn).toggleClass('ms-lg-2', isEn);
        $('#brandIcon, #themeIcon, #langIcon, #flipIcon, #sendIcon').toggleClass('ms-1', !isEn).toggleClass('me-1', isEn);
        $('#academicTitle').toggleClass('pe-3', !isEn).toggleClass('ps-3', isEn);
        $('#charCountWrap').toggleClass('me-auto', !isEn).toggleClass('ms-auto', isEn);

        $('#brandName').text(t.brandName);
        $('.navbar-toggler').attr('aria-label', t.menuAria);
        $('#langText').text(t.langBtn);

        $('[data-i18n]').each(function () {
            const key = $(this).data('i18n');
            if (t[key]) $(this).text(t[key]);
        });

        $('#avatarStageTitle').attr('title', t.flipTitle);
        $('#flipAvatar').attr('aria-label', t.flipAria);
        $('.flip-front img').attr('alt', t.frontAlt);
        $('.flip-back img').attr('alt', t.backAlt);

        $('#fullName').attr('placeholder', t.phName);
        $('#message').attr('placeholder', t.phMessage);
        $('#scrollTopRing').attr('aria-label', t.scrollTopLabel).attr('title', t.scrollTopLabel);

        // تحديث نص الاسم المتحرك
        activeNameText = t.typedName;
        nIdx = activeNameText.length;
        nDel = true;
        $('#typedName').text(activeNameText);

        // تحديث زر الوضع الليلي والمقررات ورسائل التحقق إن وجدت
        applyTheme(htmlEl.attr('data-bs-theme') || savedTheme);
        renderCourse(activeKey, false);

        if ($('#message').hasClass('is-invalid')) {
            const len = $('#message').val().trim().length;
            $('#messageError').text(len >= 15 ? '' : t.errMsgShort(15 - len));
        }
        if (!$('#formStatus').hasClass('d-none')) {
            $('#formStatus').text(t.formSuccess);
        }
    }

    applyLanguage(currentLang);

    $('#themeToggle').on('click', function () {
        const nextTheme = htmlEl.attr('data-bs-theme') === 'light' ? 'dark' : 'light';
        applyTheme(nextTheme);
        localStorage.setItem('portfolioTheme', nextTheme);
    });

    $('#langToggle').on('click', function () {
        const nextLang = currentLang === 'ar' ? 'en' : 'ar';
        applyLanguage(nextLang);
    });

    $('#courseTabs').on('click', '.course-tab', function () { renderCourse($(this).data('course')); });
    $('#nextCourseBtn').on('click', () => renderCourse(keys[(keys.indexOf(activeKey) + 1) % keys.length]));
    $('#prevCourseBtn').on('click', () => renderCourse(keys[(keys.indexOf(activeKey) - 1 + keys.length) % keys.length]));

    let isManualScrolling = false;
    let manualScrollTimer = null;

    function setActiveNavLink(hashSelector) {
        $('.nav-section-link').removeClass('is-active-nav');
        $(`.nav-section-link[href="${hashSelector}"]`).addClass('is-active-nav');
    }

    $('.nav-section-link').on('click', function (e) {
        const href = $(this).attr('href');
        const targetEl = href ? document.querySelector(href) : null;
        if (!targetEl) return;
        e.preventDefault();

        setActiveNavLink(href);
        isManualScrolling = true;
        clearTimeout(manualScrollTimer);

        const navHeight = ($('#mainNavbar').outerHeight() || 64) + 12;
        const y = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        $(targetEl).find('.reveal-item').addClass('revealed');

        manualScrollTimer = setTimeout(() => { isManualScrolling = false; }, 750);
    });

    const sectionIds = ['#about', '#courses', '#schedule', '#contact'];
    const ringBar = document.getElementById('ringBar');
    const ringBtn = $('#scrollTopRing');
    const circumference = 132;

    function onScroll() {
        const top = $(window).scrollTop();
        const total = $(document).height() - $(window).height();
        const ratio = total > 0 ? Math.min(1, Math.max(0, top / total)) : 0;

        $('#scrollProgress').css('width', (ratio * 100) + '%');
        if (ringBar) { ringBar.style.strokeDashoffset = (circumference - ratio * circumference).toFixed(1); }
        ringBtn.toggleClass('visible', top > 260);

        const winH = $(window).height();
        $('.reveal-item').each(function () {
            if (top + winH > $(this).offset().top + 50) $(this).addClass('revealed');
        });

        if (!isManualScrolling) {
            let currentSection = '#about';
            sectionIds.forEach((id) => {
                const sec = $(id);
                if (sec.length && top + 150 >= sec.offset().top) { currentSection = id; }
            });
            setActiveNavLink(currentSection);
        }
    }
    $(window).on('scroll resize', onScroll);
    onScroll();

    ringBtn.on('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    function checkName() {
        const ok = $('#fullName').val().trim().length >= 3;
        $('#fullName').toggleClass('is-valid', ok).toggleClass('is-invalid', !ok);
        return ok;
    }
    function checkEmail() {
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('#emailAddress').val().trim());
        $('#emailAddress').toggleClass('is-valid', ok).toggleClass('is-invalid', !ok);
        return ok;
    }
    function checkSubject() {
        const ok = $('#subject').val() !== '';
        $('#subject').toggleClass('is-valid', ok).toggleClass('is-invalid', !ok);
        return ok;
    }
    function checkMessage() {
        const len = $('#message').val().trim().length;
        $('#charCount').text(len);
        const ok = len >= 15;
        $('#message').toggleClass('is-valid', ok).toggleClass('is-invalid', !ok);
        $('#messageError').text(ok ? '' : translations[currentLang].errMsgShort(15 - len));
        return ok;
    }

    $('#fullName').on('input blur', checkName);
    $('#emailAddress').on('input blur', checkEmail);
    $('#subject').on('change blur', checkSubject);
    $('#message').on('input blur', checkMessage);

    $('#contactForm').on('submit', function (e) {
        e.preventDefault();
        if (checkName() && checkEmail() && checkSubject() && checkMessage()) {
            const t = translations[currentLang];
            const nameVal = $('#fullName').val().trim();
            const senderEmail = $('#emailAddress').val().trim();
            const subjText = $('#subject option:selected').text().trim();
            const msgVal = $('#message').val().trim();

            const mailBody = `${t.mailName}: ${nameVal}\n${t.mailEmail}: ${senderEmail}\n${t.mailSubject}: ${subjText}\n\n${t.mailMessage}:\n${msgVal}`;
            const mailtoUrl = `mailto:${encodeURIComponent(RECIPIENT_EMAIL)}?subject=${encodeURIComponent(subjText + ' - ' + nameVal)}&body=${encodeURIComponent(mailBody)}`;

            window.location.href = mailtoUrl;
            $('#formStatus')
                .removeClass('d-none alert-danger')
                .addClass('alert-success')
                .text(t.formSuccess);

            this.reset();
            $('.form-control, .form-select').removeClass('is-valid is-invalid');
            $('#charCount').text('0');
        }
    });
});