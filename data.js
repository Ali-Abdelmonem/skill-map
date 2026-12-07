// Skill Map data. Ratings are 0–10.
// overall = how worth learning the skill is (demand remote + Egypt, pay, ease, time to first income).
// Yanfaa course tuple: [slug, title, duration, contentRating, basis, note]
//   basis: S = lessons sampled (frames watched) + outline, O = full lesson outline read, L = listing only (title/length/instructor)
// Prices checked 2026-11-29 where marked "verified"; anything else is an estimate to confirm on the provider's site.
window.SKILL_DATA = {
  checked: "2026-11-29",
  categories: ["Tech", "Design", "Marketing", "Content & Video", "Business"],
  skills: [
    // ---------------- TECH ----------------
    {
      id: "web-frontend", name: "Web development (HTML, CSS, JavaScript)", cat: "Tech",
      overall: 9, demand: 9, pay: 8, ease: 6, speed: 7,
      summary: "The base of every website and web app. Huge demand remotely and locally, and it grows into a full career (React, full-stack). You already have a head start as a CS student.",
      requirements: ["A laptop (yours is more than enough)", "VS Code (free), a browser, Git/GitHub", "About 1–3 months of practice to build sellable landing pages; 6–12 months for job-ready front-end"],
      pros: ["Very high demand on Upwork, Mostaql and in Egyptian companies", "Builds toward a long-term career, not just gigs", "Zero cost to start; free hosting on GitHub Pages"],
      cons: ["Crowded at the beginner level, so a portfolio matters", "Needs steady practice; watching videos alone won't make you good"],
      extras: ["After the basics, learn Flexbox/Grid properly, then React", "Build 3 real projects for your portfolio (you already have My Week)"],
      yanfaa: [
        ["Html", "HTML", "1h26", 5, "O", "Tag-by-tag basics, 17 lessons"],
        ["css", "CSS", "2h49", 5, "O", "Property by property; no modern layout seen early"],
        ["JavaScript", "لغة برمجة JavaScript", "2h51", 6, "O", "40 lessons, some practice; basics only"],
        ["jquery", "jQuery", "0h43", 2, "O", "Effects only; jQuery is outdated for new projects"],
        ["portfolio_template", "Portfolio Template - إنشاء موقع شخصي", "1h17", 5, "O", "Builds one portfolio page"],
        ["pwa", "PWA - تطبيقات الويب التقدمية", "0h26", 5, "O", "Short manifest + demo"]
      ],
      free: { name: "The Odin Project (Foundations → Full Stack JavaScript)", url: "https://www.theodinproject.com", rating: 9, duration: "Foundations ≈ 2–3 months part-time (estimate)", note: "Project-based, community-backed. Pair with MDN docs." },
      paid: { name: "Scrimba Pro – Frontend Developer Career Path", url: "https://scrimba.com", rating: 8, price: "$24.50/month billed yearly ($294) or $49/month (Scrimba, 2026); regional pricing may be lower", duration: "Self-paced, roughly 3–6 months part-time (estimate)", note: "Interactive coding in the browser; very beginner-friendly." }
    },
    {
      id: "wordpress", name: "WordPress & no-code site builders (Wuilt)", cat: "Tech",
      overall: 8, demand: 9, pay: 6, ease: 8, speed: 9,
      summary: "Most small-business websites and a large share of freelance web jobs are WordPress. Wuilt is popular with Egyptian small businesses. Fastest route to paid web work.",
      requirements: ["Hosting + domain for client sites (client usually pays)", "WordPress basics + a page builder (Elementor)", "1–3 weeks to build sellable sites"],
      pros: ["Huge volume of jobs on Mostaql/Upwork", "Clients can edit their own sites, which they like", "Fast to learn, fast to deliver"],
      cons: ["Lower prices than custom code", "Lots of competition at the bottom of the market"],
      extras: ["Learn Elementor specifically; most clients ask for it", "WooCommerce for shops is a natural upsell"],
      yanfaa: [
        ["Wordpress_Essenstials", "Wordpress", "1h56", 4, "S", "25 short admin-tour lessons; mentions classic editor (dated), no page builder"],
        ["create_a_wibsite_by_wuilt", "كيفية إنشاء موقع الكتروني باستخدام ويلت", "1h07", 7, "S", "Screen demo in the real editor, step by step"],
        ["create_online_store_by_wuilt", "كيفية إنشاء متجر إلكتروني باستخدام ويلت", "1h14", 5, "O", "Includes Wuilt discount promo lessons"]
      ],
      free: { name: "Learn WordPress (learn.wordpress.org) + Elementor tutorials on YouTube", url: "https://learn.wordpress.org", rating: 8, duration: "≈ 10–20 hours to build a full site (estimate)", note: "Official, current, free. Elementor's own Academy is also free." },
      paid: { name: "Udemy WordPress + Elementor course (top-rated)", url: "https://www.udemy.com", rating: 7, price: "Varies by region and sales; check udemy.com from Egypt (not verified)", duration: "≈ 10–20 hours video (typical)", note: "Only worth it on sale; free resources cover the same ground." }
    },
    {
      id: "php-backend", name: "Backend with PHP & MySQL", cat: "Tech",
      overall: 6, demand: 6, pay: 6, ease: 6, speed: 5,
      summary: "PHP still runs WordPress and many Egyptian agency projects. Useful, but modern remote demand leans to JavaScript/Python backends.",
      requirements: ["HTML/CSS first", "Local server (XAMPP or Laragon, free)", "2–4 months to be useful; Laravel after that"],
      pros: ["Many local agency jobs", "Pairs with WordPress customisation"],
      cons: ["Less exciting remote market than Node/Python", "Yanfaa coverage is thin"],
      extras: ["If you go PHP, go straight to Laravel after the basics"],
      yanfaa: [
        ["PHP", "لغة برمجة PHP", "1h32", 3, "O", "9 lessons, very short for a language"],
        ["php_my_sql", "تطبيقات Php&Mysql", "1h29", 4, "O", "Builds a small login app"],
        ["MYSQL", "MYSQL - برمجة قواعد البيانات", "1h15", 4, "O", "Tables, insert, import/export"]
      ],
      free: { name: "Laracasts free series \"PHP for Beginners\" + freeCodeCamp Relational Database", url: "https://laracasts.com", rating: 8, duration: "≈ 15–30 hours (estimate)", note: "Modern PHP, taught clearly." },
      paid: { name: "Laracasts subscription", url: "https://laracasts.com", rating: 8, price: "Monthly/yearly subscription; check site (not verified)", duration: "Self-paced", note: "Best paid path into Laravel." }
    },
    {
      id: "data", name: "Data analysis (Python, Power BI, Tableau, Excel dashboards)", cat: "Tech",
      overall: 8, demand: 8, pay: 8, ease: 6, speed: 6,
      summary: "Companies everywhere want people who turn data into dashboards and decisions. Power BI is especially in demand in Egypt and the Gulf.",
      requirements: ["Excel comfort", "Power BI Desktop (free, Windows) and/or Python + pandas", "2–4 months for a junior portfolio"],
      pros: ["Strong job market and freelance dashboard gigs", "Your CS background makes Python/SQL easy"],
      cons: ["You need portfolio projects with real-looking data", "Entry-level roles are competitive"],
      extras: ["Learn SQL; it's the most requested data skill", "Do 2–3 Kaggle datasets as public portfolio projects"],
      yanfaa: [
        ["Python_Basics_For_Data_Analysis", "أساسيات البايثون لتحليل البيانات", "1h47", 5, "O", "Language basics"],
        ["Data_Analysis_using_python", "تحليل البيانات باستخدام بايثون", "2h33", 6, "O", "Cleaning, normalisation, stats; has files"],
        ["Data_visualization_using_python", "عرض البيانات باستخدام البايثون", "1h03", 5, "O", "One lesson per chart type"],
        ["Basics_of_Microsoft_Power_BI", "اساسيات باور بي آي", "1h22", 4, "O", "Only 5 lessons"],
        ["Power_BI_Advanced", "باور بي آي - مستوى متقدم", "1h13", 6, "O", "DAX variables, drill-through, publish; files"],
        ["Advanced_Data_Analysis_using_Power_BI", "Advanced Data Analysis using Power BI", "4h16", 6, "O", "44 lessons around a dashboard project"],
        ["Data_Analysis_using_Power_BI", "Data Analysis using Power BI", "2h37", 5, "O", "Power Query basics"],
        ["Data-Driven_Decision_By_Using_BI_Tools", "Data-Driven Decision Via BI Tools", "0h58", 4, "O", "Overview, 6 lessons"],
        ["Data_Visualization_and_Storytelling_Using_Tableau", "Data Visualization and Storytelling Using Tableau", "2h59", 6, "O", "Solid Tableau walkthrough; files"],
        ["Create_Dynamic_Dashboards_Using_Microsoft_Excel", "Create Dynamic Dashboards Using Microsoft Excel", "3h07", 6, "O", "KPI dashboard build"]
      ],
      free: { name: "Microsoft Learn: Power BI Data Analyst path + Kaggle Learn (Python, Pandas, SQL)", url: "https://learn.microsoft.com/training/powerplatform/power-bi", rating: 9, duration: "≈ 30–50 hours (estimate)", note: "Official and current; Kaggle gives hands-on notebooks." },
      paid: { name: "Google Data Analytics Professional Certificate (Coursera)", url: "https://www.coursera.org", rating: 8, price: "Via Coursera Plus: $399/year or about $59/month (verified on coursera.org)", duration: "Google suggests ≈ 6 months at under 10 h/week", note: "Recognised certificate; uses spreadsheets, SQL, Tableau, R." }
    },
    {
      id: "excel", name: "Excel & VBA automation", cat: "Tech",
      overall: 7, demand: 7, pay: 5, ease: 8, speed: 8,
      summary: "Small, quick gigs: cleaning sheets, formulas, dashboards, macros. Good starter service on Khamsat, and useful in almost any office job.",
      requirements: ["Microsoft Excel (or Google Sheets)", "1–3 weeks for intermediate level; VBA a few weeks more"],
      pros: ["Fast to learn, fast to sell", "Steady demand from businesses and HR/accounting teams"],
      cons: ["Low prices per gig", "AI tools now write basic formulas, so value moves to automation"],
      extras: ["Learn Power Query; it separates you from basic Excel users"],
      yanfaa: [
        ["microsoft-excel", "مايكروسوفت إكسيل", "1h39", 5, "O", "Basics; files"],
        ["microsoft_excel_v2", "مايكروسوفت اكسيل متقدم", "1h39", 6, "O", "Pivot tables, validation, linked sheets"],
        ["VBA_IN_EXCEL", "برمجة الاكسيل بلغة VBA", "1h38", 6, "O", "Macro recorder to first code"],
        ["Advanced_VBA_in_Excel", "برمجة الاكسيل بلغة VBA - متقدم", "1h45", 5, "O", "Variables and loops"],
        ["Excel_For_HR_personnel_function", "مايكروسوفت اكسل الخاص بشئون العاملين", "2h37", 5, "L", "HR-specific Excel"]
      ],
      free: { name: "Exceljet + Leila Gharani (YouTube)", url: "https://exceljet.net", rating: 9, duration: "≈ 10–20 hours (estimate)", note: "Exceljet's formula library is the best free reference." },
      paid: { name: "Excel Skills for Business (Macquarie, Coursera)", url: "https://www.coursera.org", rating: 8, price: "Via Coursera Plus: $399/year or about $59/month (verified)", duration: "4 courses, ≈ 6 months part-time (provider estimate, not verified)", note: "Structured, exercise-heavy." }
    },
    {
      id: "mobile", name: "Mobile apps (Android/Kotlin, Flutter)", cat: "Tech",
      overall: 8, demand: 8, pay: 8, ease: 5, speed: 5,
      summary: "Apps pay more than websites and Flutter is in demand in Egypt and the Gulf. Your Mobile App course gives you a start.",
      requirements: ["Android Studio (free); your laptop is fine", "3–6 months to build sellable apps"],
      pros: ["Higher prices than web gigs", "Good local job market"],
      cons: ["Longer to learn", "App store accounts cost money (Google Play has a one-time fee)"],
      extras: ["For freelancing, Flutter (one codebase for Android + iOS) is usually the better bet"],
      yanfaa: [
        ["android", "أندرويد - Android", "7h38", 3, "O", "Java-era Android; outdated approach"],
        ["Android_With_Firebase", "الاندرويد مع \"FireBase\"", "2h34", 5, "O", "Auth + Firestore; still useful concepts"],
        ["learning_kotlin_programming_language", "تعلم لغة البرمجة \" Kotlin\"", "3h16", 5, "O", "Language basics, 31 lessons"]
      ],
      free: { name: "Android Basics with Compose (Google) or Flutter's official docs + codelabs", url: "https://developer.android.com/courses", rating: 9, duration: "≈ 40–60 hours (estimate)", note: "Official, modern (Jetpack Compose)." },
      paid: { name: "Udemy \"Flutter & Dart – The Complete Guide\" (top-rated)", url: "https://www.udemy.com", rating: 8, price: "Varies by sale and region (not verified)", duration: "≈ 30+ hours video (typical)", note: "Buy only on sale." }
    },
    {
      id: "programming", name: "Programming languages (Java, C#/.NET)", cat: "Tech",
      overall: 7, demand: 7, pay: 8, ease: 6, speed: 4,
      summary: "Enterprise and banking jobs in Egypt use Java and .NET a lot. More of a job path than a quick-freelance path.",
      requirements: ["JDK or .NET SDK (free)", "6+ months to job-ready with a framework (Spring / ASP.NET)"],
      pros: ["Stable, well-paid local jobs", "You already study it at university"],
      cons: ["Slow route to freelance money"],
      extras: ["Pick one ecosystem and add its web framework"],
      yanfaa: [
        ["java", "مبادئ وأساسيات الجافا", "5h42", 6, "O", "46 lessons with practice"],
        ["NET_Development_Step_By_Step", "NET Development Step By Step.", "2h46", 5, "O", "C# basics to .NET Core intro"]
      ],
      free: { name: "University of Helsinki Java MOOC / Microsoft Learn C# path", url: "https://java-programming.mooc.fi", rating: 10, duration: "Java MOOC ≈ 2 × 7 weeks (estimate)", note: "Exercises auto-graded; one of the best free programming courses." },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "Free options are better than most paid ones." }
    },
    {
      id: "linux-cloud", name: "Linux, shell & cloud (toward DevOps)", cat: "Tech",
      overall: 8, demand: 8, pay: 9, ease: 5, speed: 4,
      summary: "DevOps and cloud are among the best-paid tech paths. Linux and shell are the foundation.",
      requirements: ["A Linux VM or WSL (free)", "6–12 months to junior DevOps; cloud certificate helps"],
      pros: ["High pay, remote-friendly", "Fewer beginners than web dev"],
      cons: ["Long path before first income", "Cloud practice can cost money if you're careless"],
      extras: ["AWS free tier for practice; set billing alerts"],
      yanfaa: [
        ["unix_linux", "UNIX/Linux Essentials", "4h48", 6, "O", "33 lessons, broad commands + file system"],
        ["bash_shell_scripting", "Bash Shell Scripting", "2h08", 5, "O", "Variables, params, conditionals"],
        ["Cloud_Computing101", "Cloud Computing 101", "2h12", 3, "O", "Untitled lessons; conceptual"],
        ["Networking_Fundamentals", "Networking Fundamentals", "1h27", 3, "O", "Untitled lessons (Entlaqa)"]
      ],
      free: { name: "Linux Journey + AWS Skill Builder \"Cloud Practitioner Essentials\"", url: "https://skillbuilder.aws", rating: 9, duration: "≈ 20–30 hours (estimate)", note: "Official AWS training is free; the exam is not." },
      paid: { name: "AWS Certified Cloud Practitioner exam", url: "https://aws.amazon.com/certification", rating: 7, price: "About $100 per attempt (not verified for 2026)", duration: "Exam ≈ 90 minutes; prep 3–6 weeks", note: "A certificate, not a course." }
    },
    {
      id: "security", name: "Cybersecurity", cat: "Tech",
      overall: 7, demand: 8, pay: 9, ease: 4, speed: 3,
      summary: "High pay and growing demand, but a long road; entry usually through SOC analyst roles.",
      requirements: ["Networking + Linux basics first", "Lab practice platforms", "1+ year to employable"],
      pros: ["Well paid, growing field", "Your Cybersecurity course is a start"],
      cons: ["Few freelance gigs for beginners", "Yanfaa content here is awareness level, not career level"],
      extras: ["TryHackMe streaks are a good habit and portfolio"],
      yanfaa: [
        ["End_User_Security_Awareness", "End User Security Awareness", "1h18", 4, "O", "Awareness for normal users, not a career"],
        ["Certified_Information_Systems_Auditor_CISA", "Certified Information Systems Auditor CISA", "3h04", 3, "O", "6 videos for a very large certificate"]
      ],
      free: { name: "TryHackMe free rooms (Pre-Security, Intro to Cyber)", url: "https://tryhackme.com", rating: 8, duration: "≈ 40 hours for the beginner paths (estimate)", note: "Hands-on labs in the browser." },
      paid: { name: "Google Cybersecurity Professional Certificate (Coursera)", url: "https://www.coursera.org", rating: 8, price: "Via Coursera Plus: $399/year or about $59/month (verified)", duration: "≈ 6 months part-time (provider estimate)", note: "Good structured entry point." }
    },
    {
      id: "ai-tools", name: "AI tools, prompting & automation", cat: "Tech",
      overall: 8, demand: 9, pay: 7, ease: 7, speed: 7,
      summary: "Businesses pay for chatbots, automated workflows and AI content pipelines. Your coding background is a big advantage.",
      requirements: ["ChatGPT/Claude accounts", "Automation tools like n8n or Make (free tiers)", "2–6 weeks to build first workflows"],
      pros: ["Fast-growing demand", "Can be sold to the same local businesses (WhatsApp bots, lead forms)"],
      cons: ["Tools change monthly", "Clients often unsure what they need; you must explain value"],
      extras: ["See \"Automation with n8n / Make\" in Not on Yanfaa"],
      yanfaa: [
        ["Prompt_Engineering", "Prompt Engineering", "2h09", 5, "O", "Prompt library, AI workflow, market research"],
        ["How_to_build_chatbots_with_ibm_watson_and_google_dialogflow", "(كيفية بناء شات بوت باستخدام (آي بي إم واتسون ومساعد جوجل", "3h30", 3, "O", "Older chatbot platforms"],
        ["Robotic_process_automation_foundation", "Robotic process automation foundation", "1h22", 2, "O", "5 untitled lessons"],
        ["AI_For_Teenagers_And_Parents", "AI For Teenagers And Parents", "0h55", 3, "O", "General awareness, not career"]
      ],
      free: { name: "Anthropic & OpenAI prompt engineering guides + n8n official courses", url: "https://docs.n8n.io/courses/", rating: 8, duration: "≈ 10–20 hours (estimate)", note: "Official and current." },
      paid: { name: "Generative AI for Everyone (DeepLearning.AI, Coursera)", url: "https://www.coursera.org", rating: 6, price: "Via Coursera Plus: $399/year or about $59/month (verified)", duration: "≈ 6 hours (provider estimate)", note: "Conceptual; you'll learn more by building." }
    },
    {
      id: "arduino", name: "Electronics & Arduino", cat: "Tech",
      overall: 4, demand: 4, pay: 4, ease: 6, speed: 3,
      summary: "Fun and useful for graduation projects, but not a laptop-income skill.",
      requirements: ["Arduino kit (hardware cost)"],
      pros: ["Hands-on, good for projects"], cons: ["Needs hardware; little remote freelance demand"], extras: [],
      yanfaa: [["Arduino_for_robotics", "Arduino For Robotics", "5h30", 7, "O", "30 lessons from electronics basics; files"]],
      free: { name: "Arduino official docs + Paul McWhorter (YouTube)", url: "https://docs.arduino.cc", rating: 9, duration: "≈ 20 hours (estimate)", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "it-career", name: "IT career orientation", cat: "Tech",
      overall: 5, demand: 5, pay: 5, ease: 9, speed: 2,
      summary: "Helps choose a track; doesn't teach a sellable skill.",
      requirements: [], pros: ["Quick overview of IT tracks"], cons: ["No skill gained"], extras: [],
      yanfaa: [["how_to_start_it_career", "كيف تبدأ حياتك العملية في مجال ال IT", "2h07", 6, "O", "Tracks overview with files"]],
      free: { name: "roadmap.sh", url: "https://roadmap.sh", rating: 9, duration: "Reference", note: "Step-by-step roadmaps for every tech role." },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },

    // ---------------- DESIGN ----------------
    {
      id: "graphic-design", name: "Graphic design (Photoshop, Illustrator, principles)", cat: "Design",
      overall: 7, demand: 8, pay: 5, ease: 6, speed: 6,
      summary: "Always in demand, but very crowded and price-sensitive. Good taste plus a strong portfolio is what sells.",
      requirements: ["Adobe Photoshop/Illustrator (subscription) or free alternatives (Photopea, Affinity, Inkscape)", "2–4 months to a sellable portfolio"],
      pros: ["Constant demand from businesses", "Combines well with social media and web"],
      cons: ["Crowded, low prices at the start", "Adobe subscription cost"],
      extras: ["Post work on Behance; clients look there"],
      yanfaa: [
        ["Basics-of-photoshop", "أساسيات الفوتوشوب", "5h21", 6, "O", "33-lesson tool tour; files"],
        ["Basics-of-illustrator", "أساسيات الاليستريتور", "5h40", 6, "O", "35 lessons; files"],
        ["Elements_Of_Graphic_Design", "عناصر التصميم الجرافيكي", "1h56", 5, "O", "Line, shape, texture, colour theory"],
        ["Principles_OfGraphic_Design", "Principles Of Graphic Design", "1h01", 4, "L", "Short principles overview"],
        ["The-Right-Steps-To-PERFECT-Composition", "التكوين", "0h41", 5, "L", "Composition"],
        ["The-Geometry-of%20Color-Harmony", "الألوان", "0h23", 4, "L", "Colour harmony, very short"],
        ["The_Secret_Language_Of_Visual_Communication", "اللغة السريه للتواصل البصرى", "0h47", 4, "L", ""],
        ["Design_thinking", "كيف تفكر كمصمم", "1h06", 5, "L", ""],
        ["adobe_indesign", "أساسيات أدوبي إنديزاين", "5h32", 5, "O", "Print layout; niche"],
        ["Photo-Manipulation", "دمج الصور", "1h30", 6, "O", "Composition, perspective, value, colour"],
        ["The-Basics-Of-Photo-Manipulation", "أساسيات دمج الصور", "1h08", 5, "L", ""],
        ["Conceptual_Manipulation_advanced", "دمج الصور - المستوى المتقدم", "1h11", 5, "L", ""],
        ["How-To-present-Your-Work", "كيف تعرض اعمالك", "2h44", 7, "O", "Presenting work, Behance, real examples"],
        ["Portfolio_Under_Review", "البورتفوليو تحت الاختبار", "1h32", 7, "O", "Portfolio criteria and rejection reasons"]
      ],
      free: { name: "Photopea (free Photoshop in browser) + Satori Graphics / Envato Tuts+ on YouTube", url: "https://www.photopea.com", rating: 8, duration: "≈ 30–60 hours practice (estimate)", note: "Free software removes the Adobe cost while learning." },
      paid: { name: "Domestika graphic design courses", url: "https://www.domestika.org", rating: 7, price: "Often discounted per course; check site (not verified)", duration: "≈ 2–5 hours each (typical)", note: "Project-based, taught by working designers." }
    },
    {
      id: "logo-branding", name: "Logo & brand identity design", cat: "Design",
      overall: 7, demand: 7, pay: 6, ease: 5, speed: 6,
      summary: "Every new business needs a logo and identity. Higher value than single social posts when you sell the full package.",
      requirements: ["Illustrator (or Inkscape/Affinity)", "Sketching + typography basics", "2–3 months"],
      pros: ["Clear deliverable clients understand", "Packages (logo + colours + templates) raise price"],
      cons: ["Very competitive on Khamsat", "AI logo generators pressure the low end"],
      extras: ["Arabic logo design is a real niche in Egypt and the Gulf"],
      yanfaa: [
        ["Logo-Crafting", "حرفة صناعة الشعار", "3h56", 8, "O", "Deep: 31 lessons, culture, shapes, sketching; files"],
        ["Logo-Design", "تصميم الشعارات", "1h36", 6, "O", "Brief, moodboard, step-by-step logo"],
        ["Secrets_of_logo_designs", "أسرار تصميم الشعارات", "0h28", 3, "L", "Too short to teach much"],
        ["Introduction_To_Visual_Identity_Design_", "Introduction To Visual Identity Design", "1h21", 6, "O", "Client process from deal to delivery"],
        ["A_Study_in_Brand_Building", "دراسة في بناء علامة تجارية", "2h44", 5, "L", ""],
        ["Brand_Strategy_Omar", "The science behind brand building", "1h29", 5, "L", ""],
        ["Arabic-calligraphy-diploma", "دبلومة الشعار العربي", "5h07", 7, "L", "Arabic logo diploma; rare topic, long"]
      ],
      free: { name: "Will Paterson & Satori Graphics logo process videos (YouTube)", url: "https://www.youtube.com/@SatoriGraphics", rating: 7, duration: "≈ 10–20 hours (estimate)", note: "" },
      paid: { name: "Domestika logo design courses", url: "https://www.domestika.org", rating: 7, price: "Often discounted per course (not verified)", duration: "≈ 3–5 hours (typical)", note: "" }
    },
    {
      id: "social-design", name: "Social media design (incl. Canva)", cat: "Design",
      overall: 7, demand: 9, pay: 4, ease: 9, speed: 9,
      summary: "Huge local demand from shops, clinics and restaurants. Easy start, low prices; best sold as a monthly package.",
      requirements: ["Canva (free; Pro optional) or Photoshop", "1–3 weeks"],
      pros: ["Fastest design skill to sell", "Monthly retainers possible"],
      cons: ["Low prices", "Many competitors"],
      extras: ["Bundle with social media management for more value"],
      yanfaa: [
        ["The_basics_of_learning_social_media_design", "أساسيات تعلم تصميمات السوشيال ميديا", "2h08", 5, "O", "Styles, ideas, retouch, blending"],
        ["Social-Media-Designs", "تصميمات السوشيال ميديا", "2h06", 5, "O", "Multi-part walkthroughs; files"],
        ["professional_design_using_Canva", "احترف التصميم باستخدام Canva", "1h35", 5, "S", "Tool tour by a branding coach"]
      ],
      free: { name: "Canva Design School", url: "https://www.canva.com/designschool/", rating: 8, duration: "≈ 3–6 hours (estimate)", note: "Official, short, practical." },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "Practice on real briefs instead." }
    },
    {
      id: "ui-ux", name: "UI/UX design (Figma)", cat: "Design",
      overall: 8, demand: 8, pay: 8, ease: 6, speed: 5,
      summary: "Designing app and web interfaces. Strong remote demand, pairs perfectly with front-end development.",
      requirements: ["Figma (free plan)", "3–6 months to a junior portfolio (case studies)"],
      pros: ["Good pay", "Huge advantage if you can also code what you design"],
      cons: ["Portfolio case studies take time", "Junior market is competitive"],
      extras: ["Designer + front-end developer is a rare, valuable combo"],
      yanfaa: [
        ["fundamentals_of_ui_ux", "أساسيات تصميم UI/UX", "2h03", 5, "O", "UX process (persona, flow, IA); little Figma"],
        ["Building_Your_AI_Design_System", "Building Your AI Design System", "5h38", 4, "O", "6 untitled lessons; unclear content"]
      ],
      free: { name: "Figma's official YouTube + Figma Learn", url: "https://help.figma.com/hc/en-us/categories/360002051613", rating: 8, duration: "≈ 15–30 hours (estimate)", note: "" },
      paid: { name: "Google UX Design Professional Certificate (Coursera)", url: "https://www.coursera.org", rating: 8, price: "Via Coursera Plus: $399/year or about $59/month (verified)", duration: "≈ 6 months part-time (provider estimate)", note: "Builds 3 portfolio projects." }
    },
    {
      id: "ai-design", name: "AI image tools (Midjourney etc.)", cat: "Design",
      overall: 6, demand: 7, pay: 5, ease: 8, speed: 8,
      summary: "Useful add-on for designers and marketers; rarely enough alone.",
      requirements: ["Paid AI image subscription (e.g. Midjourney)"],
      pros: ["Very fast results", "Good for ads and mockups"], cons: ["Tool subscription cost", "Low barrier, so low prices"], extras: [],
      yanfaa: [
        ["Introduction_To_Midjourney_Ai", "Introduction To Midjourney Ai", "0h35", 5, "O", "Prompts, parameters, image prompts"],
        ["Next-Gen_Design_With_AI", "Next-Gen Design With AI", "2h23", 6, "O", "4 practical projects"],
        ["Digital_Painting_With_AI", "الرسم الرقمي باستخدام الذكاء الإصطناعي", "0h30", 4, "L", ""]
      ],
      free: { name: "Midjourney official docs", url: "https://docs.midjourney.com", rating: 7, duration: "≈ 2–4 hours", note: "" },
      paid: { name: "Midjourney subscription (tool, not course)", url: "https://www.midjourney.com", rating: 0, price: "Monthly plans; check site (not verified)", duration: "—", note: "" }
    },
    {
      id: "3d", name: "3D (Blender, Cinema 4D, ZBrush, archviz)", cat: "Design",
      overall: 6, demand: 6, pay: 7, ease: 3, speed: 3,
      summary: "Well paid niches (product renders, archviz, motion), but slow to learn.",
      requirements: ["Blender (free); your RTX 4060 is good for rendering", "6–12 months"],
      pros: ["Good pay for skilled work", "Your GPU is a real advantage"], cons: ["Long learning curve"], extras: [],
      yanfaa: [
        ["Fundamentals_of_blender", "Fundamentals Of Blender", "2h13", 5, "L", ""],
        ["Blender_Level_2", "بلندر - المستوى الثاني", "1h32", 5, "L", ""],
        ["Cinema_4D", "Start with Cinema 4D & Redshift", "3h22", 6, "L", ""],
        ["Designing-and-animating-Cinema-4D-album-cover", "تصميم و تحريك ألبوم كفر Cinema 4D", "2h40", 6, "L", ""],
        ["Zbrush_Fundamentals", "Fundamentals Of Zbrush", "1h51", 5, "L", ""],
        ["Fundamentals_Of_ZBrush", "أساسيات برنامج Zbrush", "1h26", 5, "L", ""],
        ["Fundamentals_Of_Interior_Design", "أساسيات الإظهار المعماري", "4h14", 6, "L", "Architectural visualisation"],
        ["Game_Asset_Design", "تصميم عناصر الألعاب", "0h44", 4, "L", ""]
      ],
      free: { name: "Blender Guru \"Donut\" series (YouTube)", url: "https://www.youtube.com/@blenderguru", rating: 10, duration: "≈ 6–10 hours", note: "The classic Blender starting point." },
      paid: { name: "Blender Studio subscription", url: "https://studio.blender.org", rating: 7, price: "Monthly subscription; check site (not verified)", duration: "Self-paced", note: "" }
    },
    {
      id: "drawing", name: "Drawing, illustration & characters", cat: "Design",
      overall: 5, demand: 5, pay: 5, ease: 4, speed: 3,
      summary: "Valuable art skill; income usually comes later via illustration, comics or animation.",
      requirements: ["Drawing tablet for digital work"], pros: ["Foundation for illustration and animation"], cons: ["Slow to monetise"], extras: [],
      yanfaa: [
        ["Drawing-Fundamentals", "أساسيات الرسم", "1h26", 5, "L", ""], ["drawing_fundamentals2", "أساسيات الرسم - المستوى الثاني", "1h28", 5, "L", ""],
        ["Digital-Drawing", "الرسم الديجيتال", "1h38", 5, "L", ""], ["digital_painting_advanced", "الرسم الديجيتال - مستوى متقدم", "1h26", 5, "L", ""],
        ["Anatomy-Drawing", "رسم تشريح الجسم", "1h00", 5, "L", ""], ["Advanced_Anatomy", "رسم تشريح الجسم - مستوى متقدم", "1h46", 5, "L", ""],
        ["Portrait-Drawing", "رسم البورتريه", "1h29", 5, "L", ""], ["Caricature-Drawing", "رسم الكاريكاتير", "0h46", 5, "L", ""],
        ["Characters-Design", "تصميم الشخصيات", "0h51", 5, "L", ""], ["Cartoon_Character_Design", "تصميم الشخصيات الكارتونية", "0h44", 5, "L", ""],
        ["Cartoon_fundamentals_for_face_drawing", "كيفية رسم وجه كرتوني", "0h58", 5, "L", ""], ["Comic_Drawing", "رسم الكوميكس", "2h25", 5, "L", ""],
        ["Model_Sheet_Design", "Model Sheet Design", "1h00", 5, "L", ""], ["Storyboarding", "مبادئ وطرق تنفيذ القصص المصورة - Storyboarding", "0h48", 5, "L", ""]
      ],
      free: { name: "Drawabox + Proko (YouTube)", url: "https://drawabox.com", rating: 9, duration: "Months of practice", note: "" },
      paid: { name: "Proko courses", url: "https://www.proko.com", rating: 8, price: "Per course; check site (not verified)", duration: "Self-paced", note: "" }
    },
    {
      id: "calligraphy", name: "Arabic calligraphy", cat: "Design",
      overall: 3, demand: 3, pay: 4, ease: 4, speed: 2,
      summary: "Beautiful craft; Yanfaa is one of the few Arabic-language places teaching it, but it's not a fast income path.",
      requirements: ["Pens/qalam and practice time"], pros: ["Rare in online courses", "Feeds into Arabic logo design"], cons: ["Little direct demand"], extras: [],
      yanfaa: [
        ["Calligraphy-For-Beginners", "أساسيات فن الخط والكاليجرافي", "1h20", 6, "L", ""], ["Fundamentals_of_Ruqaa_Lettering", "أساسيات خط الرقعة", "1h28", 6, "L", ""],
        ["Basics_Of_Diwani_Calligraphy", "أساسيات الخط الديواني", "2h32", 6, "L", ""], ["art_and_secrets_of_diwani_lettering", "فنيات الخط الديواني", "1h35", 6, "L", ""],
        ["art_and_secrets_of_naskh_lettering", "فنيات خط النسخ", "1h28", 6, "L", ""], ["Farsi_font_In_design", "الخط الفارسي في التصميم", "1h53", 6, "L", ""],
        ["Principles-of-Kufic-Geometric-Calligraphy", "مبادئ الخط الكوفي الهندسي", "5h28", 6, "L", ""], ["ADVANCED_KufiC_GEOMETRIC_CALLIGRAPHY", "الخط الكوفي الهندسي متقدم", "2h04", 6, "L", ""]
      ],
      free: { name: "YouTube calligraphy teachers", url: "", rating: 5, duration: "—", note: "Quality varies; Yanfaa may be the better option here." },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "print", name: "Print production", cat: "Design",
      overall: 3, demand: 3, pay: 4, ease: 7, speed: 4,
      summary: "Useful if you work with print shops; not a laptop-income skill.",
      requirements: [], pros: ["Avoids costly print mistakes"], cons: ["Niche"], extras: [],
      yanfaa: [
        ["Secrets_Of_Digital_Printing", "Secrets Of Digital Printing", "1h06", 5, "L", ""],
        ["Fundamentals_of_offset_printing", "أساسيات الطباعة الأوفست", "1h03", 5, "L", ""],
        ["Essentials_Of_Paper_Printing", "أساسيات الطباعة الورقية", "0h43", 5, "L", ""]
      ],
      free: { name: "Print shop guides (prepress basics)", url: "", rating: 5, duration: "—", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "art-direction", name: "Art direction & advertising creative", cat: "Design",
      overall: 5, demand: 5, pay: 7, ease: 4, speed: 2,
      summary: "Agency-level thinking. Valuable later in a design or marketing career, not as a first skill.",
      requirements: ["Design or copywriting experience first"], pros: ["Higher-level, better-paid role"], cons: ["Not a beginner path"], extras: [],
      yanfaa: [
        ["Introduction_To_Art_Direction", "Introduction To Art Direction", "0h27", 4, "L", ""], ["Fundamentals_of_ArtDirection", "Fundamentals of Art Direction", "0h38", 4, "L", ""],
        ["Art_direction_Level_2", "Art direction Level 2", "0h51", 5, "L", ""], ["Advertising_agencies_secrets", "أسرار وكالات الإعلان", "3h21", 6, "L", ""],
        ["Creative_thinking", "التفكير الإبداعي للإعلانات", "0h54", 5, "L", ""], ["Story_Selling", "StorySelling™", "2h33", 5, "L", ""],
        ["Stop_Selling_Start_Storytelling", "Stop Selling Start Storytelling", "1h19", 5, "L", ""]
      ],
      free: { name: "Agency case studies (D&AD, Cannes Lions archives)", url: "https://www.dandad.org", rating: 6, duration: "—", note: "" },
      paid: { name: "Not needed now", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },

    // ---------------- MARKETING ----------------
    {
      id: "meta-ads", name: "Facebook & Instagram ads (media buying)", cat: "Marketing",
      overall: 8, demand: 9, pay: 7, ease: 6, speed: 7,
      summary: "One of the most demanded marketing skills in Egypt. Every online shop needs someone running ads. Pay grows with results.",
      requirements: ["A real ad budget to practise (even small)", "Meta Business account", "1–3 months with practice"],
      pros: ["Huge local demand; retainers common", "Results are measurable, so good buyers get paid well"],
      cons: ["You need ad money to practise", "Ad accounts get restricted easily; learn the rules"],
      extras: ["Pairs with your web skills: you build the landing page and run the ads"],
      yanfaa: [
        ["Facebook_Ads", "إعلانات فيسبوك الممولة", "5h19", 6, "O", "Setup through targeting, 17 lessons"],
        ["Advanced_Facebook_ADs", "Advanced Facebook ADs", "15h33", 6, "O", "Very broad 38 lessons; page setup to ads"],
        ["Facebook_ADs_Analysis", "تحليل نتائج إعلانات فيسبوك", "3h06", 7, "O", "Metrics, structure, Excel analysis: practical"],
        ["Facebook_Custom_Audience_Explained", "الجمهور المخصص في إعلانات فيسبوك", "1h32", 6, "L", ""],
        ["Understanding_Social_Media_ADs", "Understanding Social Media Ads", "2h00", 5, "L", ""],
        ["How_To_Create_Winning_Ads", "How To Create Winning Ads", "1h10", 3, "O", "Untitled lessons"],
        ["UGC_ADs_Creation_Using_AI", "UGC ADs Creation Using AI", "0h46", 5, "O", "AI UGC ads, 6 lessons"],
        ["Facebook-ads-for-real-estate", "إعلانات فيسبوك لمجال العقارات", "0h38", 4, "L", "Real estate only"]
      ],
      free: { name: "Meta Blueprint free courses + Ben Heath (YouTube)", url: "https://www.facebook.com/business/learn", rating: 7, duration: "≈ 10–20 hours (estimate)", note: "Official but salesy; Ben Heath shows real campaigns." },
      paid: { name: "Meta Certified Digital Marketing Associate exam", url: "https://www.facebook.com/business/learn/certification", rating: 6, price: "About $99 per attempt (third-party 2026 sources; check Meta)", duration: "Exam ≈ 90 minutes", note: "A certificate, not training. Results matter more to clients." }
    },
    {
      id: "google-ads", name: "Google Ads", cat: "Marketing",
      overall: 7, demand: 7, pay: 7, ease: 6, speed: 6,
      summary: "Search ads for businesses with clear intent (clinics, services). Less common than Meta ads locally, steady remotely.",
      requirements: ["Practice budget", "1–2 months"],
      pros: ["Free official certification", "Higher-intent leads for clients"], cons: ["Can burn money fast if done wrong"], extras: [],
      yanfaa: [["Google_Ads", "Google ADs | إعلانات جوجل", "1h27", 5, "O", "Keywords, campaign, ad groups"]],
      free: { name: "Google Skillshop Google Ads certifications", url: "https://skillshop.withgoogle.com", rating: 9, duration: "≈ 10–20 hours (estimate)", note: "Foundational certifications are free (verified on Google's help pages)." },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "Skillshop is official and free." }
    },
    {
      id: "seo", name: "SEO (search engine optimisation)", cat: "Marketing",
      overall: 8, demand: 8, pay: 7, ease: 6, speed: 5,
      summary: "Getting websites found on Google. Sells well together with building websites; strong remote demand.",
      requirements: ["A website to practise on (you have GitHub Pages)", "Free tools: Google Search Console", "2–3 months"],
      pros: ["Pairs naturally with web dev", "Monthly retainers"], cons: ["Results take months; clients get impatient"], extras: [],
      yanfaa: [
        ["SEO", "تحسين نتائج محركات البحث - SEO", "2h55", 5, "O", "Theory-heavy; how search works"],
        ["SEO-Funnel-Optimization", "SEO مراحل تطوير نتائج محركات البحث", "0h48", 4, "O", "Phases overview"]
      ],
      free: { name: "Google Search Central SEO Starter Guide + Ahrefs Academy free courses", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide", rating: 9, duration: "≈ 10–15 hours (estimate)", note: "Straight from Google, plus a top SEO tool's training." },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "social-media", name: "Social media management & strategy", cat: "Marketing",
      overall: 7, demand: 9, pay: 5, ease: 8, speed: 8,
      summary: "Running pages for businesses: content plans, posting, replies. Very high local demand, modest pay; retainers possible.",
      requirements: ["Phone + Canva", "Basic copywriting", "2–4 weeks"],
      pros: ["Easy to start", "Monthly recurring clients"], cons: ["Low pay at entry", "Lots of client communication"], extras: [],
      yanfaa: [
        ["Social-Media-Management-101", "مبادئ إدارة مواقع التواصل الاجتماعي", "2h02", 6, "O", "Practical page management tasks"],
        ["Social-Media-Strategy", "إستراتيجية العمل على مواقع التواصل الاجتماعي", "2h36", 6, "O", "Persona, platform choice, SMART goals"],
        ["TikTok_for_business", "TikTok For Business", "1h41", 6, "O", "Many practical lessons"],
        ["Fundamentals_of_SocialMedia_Marketing", "Fundamentals of Social Media Marketing", "1h32", 3, "O", "4 untitled lessons"],
        ["Presence_on_Snapchat_and_Tiktok", "Presence on tiktok and snapchat", "0h44", 4, "L", ""],
        ["Influencer_Marketing", "Influencer Marketing", "1h38", 5, "L", ""],
        ["Digital_Strategy", "إستراتيجية التسويق الإلكتروني", "1h48", 5, "L", ""]
      ],
      free: { name: "HubSpot Academy Social Media Marketing (free certificate)", url: "https://academy.hubspot.com", rating: 8, duration: "≈ 5–8 hours (estimate)", note: "" },
      paid: { name: "Meta Social Media Marketing Professional Certificate (Coursera)", url: "https://www.coursera.org", rating: 7, price: "Via Coursera Plus: $399/year or about $59/month (verified)", duration: "≈ 5–7 months part-time (provider estimate)", note: "" }
    },
    {
      id: "digital-marketing", name: "Digital marketing fundamentals & strategy", cat: "Marketing",
      overall: 6, demand: 7, pay: 6, ease: 8, speed: 4,
      summary: "Broad overview. Useful context, but clients pay for a specific skill (ads, SEO, content), not \"marketing\" in general.",
      requirements: [], pros: ["Good context for any marketing skill"], cons: ["Theory alone doesn't sell"], extras: [],
      yanfaa: [
        ["Fundamental_Of_Digital_Marketing", "أساسيات التسويق الرقمي", "2h22", 4, "O", "Theory: 4Ps, strategy, ad models"],
        ["Digital-Marketing-Diploma", "دبلومة التسويق الإلكتروني", "3h36", 5, "O", "Broad overview, 28 lessons"],
        ["Marketeer_AtoZ", "Marketeer A to Z", "5h42", 5, "O", "Setup + strategy series"],
        ["guide-to-Marketing", "أساسيات التسويق للمبتدئين", "1h40", 4, "L", ""], ["Marketing_Skills", "Marketing Skills", "1h53", 4, "L", ""],
        ["Digital_Marketing_career_roadmap", "Digital Marketing career roadmap", "0h43", 5, "L", ""], ["How_to_create_marketing_plan", "كيفية إنشاء خطة تسويقية", "1h57", 5, "L", ""],
        ["Marketing_analysis_beginners", "دليل التحليل التسويقي للمبتدئين", "2h17", 5, "L", ""], ["ConsumerBehavior", "Consumer Behavior", "0h40", 4, "L", ""],
        ["Understanding_Strategy", "Understanding Strategy", "1h21", 4, "L", ""], ["Strategy_From_Planning_To_Execution", "Strategy From Planning To Execution", "0h24", 3, "L", ""],
        ["Startup_Marketing", "التسويق للشركات الناشئة", "0h16", 3, "L", "16 minutes"], ["Brand_Strategy", "Brand Strategy", "1h26", 5, "L", ""],
        ["Product-life-cycle", "دورة حياة المنتج", "1h08", 4, "L", ""], ["Product_Management", "Product Management", "1h42", 4, "L", ""]
      ],
      free: { name: "HubSpot Academy Digital Marketing (free certificate)", url: "https://academy.hubspot.com", rating: 8, duration: "≈ 6–8 hours (estimate)", note: "" },
      paid: { name: "Google Digital Marketing & E-commerce Professional Certificate (Coursera)", url: "https://www.coursera.org", rating: 8, price: "Via Coursera Plus: $399/year or about $59/month (verified)", duration: "≈ 6 months part-time (provider estimate)", note: "" }
    },
    {
      id: "copywriting", name: "Copywriting & content writing", cat: "Marketing",
      overall: 8, demand: 8, pay: 7, ease: 7, speed: 8,
      summary: "Writing that sells: ads, landing pages, posts, emails. Arabic + English writers are in demand on Khamsat, Mostaql and Upwork.",
      requirements: ["Strong Arabic and/or English", "Samples portfolio", "2–6 weeks to first gigs"],
      pros: ["No tools needed", "Pairs with web, ads and social media"], cons: ["AI writing pressures cheap gigs; strategy and quality win"], extras: [],
      yanfaa: [
        ["Copywriting_Skills_And_Technique", "مهارات كتابة المحتوى التسويقي", "2h30", 6, "O", "Persona, SWOT, ideas, ad vs content"],
        ["Digital_Copywriting_basics", "أساسيات كتابة المحتوى للسوشيال ميديا", "1h24", 5, "O", "Ad structure, brand voice"],
        ["Digital_copywriting_Level_2", "كتابة المحتوى للسوشيال ميديا - المستوى الثاني", "3h30", 7, "O", "Agency-level: archetypes, creative process"],
        ["How_to_write_advertising_content", "كيفية كتابة محتوى إعلاني", "0h46", 5, "L", ""],
        ["content_principles%20", "أساسيات المحتوى للمبتدئين", "2h28", 5, "L", ""],
        ["The_Art_Of_Content_Creation", "فن صناعة المحتوى", "0h39", 4, "L", ""],
        ["Freelancing_intro", "Intro to freelance", "1h05", 5, "O", "Content-writing mindset despite the title"],
        ["Writing-fundamentals-part-one", "أساسيات الكتابة ١", "0h42", 4, "L", ""], ["writing-fundamentals-part-two", "أساسيات الكتابة ٢", "0h30", 4, "L", ""],
        ["learning_how_to_write_3", "أساسيات الكتابة ٣", "0h32", 4, "L", ""],
        ["Proofreading", "التدقيق اللغوي", "1h13", 6, "O", "Arabic proofreading; niche gigs exist"],
        ["Arabic_grammar_for_media_personnel", "قواعد النحو والإلقاء للإعلاميين", "1h56", 5, "L", ""]
      ],
      free: { name: "Copyhackers & Copyblogger free articles + HubSpot Content Marketing (free)", url: "https://academy.hubspot.com", rating: 7, duration: "≈ 10 hours + daily practice", note: "Practice writing real ads beats any course." },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "ecommerce", name: "E-commerce & dropshipping", cat: "Marketing",
      overall: 5, demand: 7, pay: 6, ease: 5, speed: 4,
      summary: "Running your own store needs capital for ads and has real risk of loss. Better later; building stores for others is the safer service.",
      requirements: ["Store platform fees + ad budget: roughly $400–1,000+ to test (estimate)", "Payment receiving solved (hard from Egypt)"],
      pros: ["Can scale", "Store-building is also a service you can sell"],
      cons: ["Upfront money, high failure rate", "USD ad payments and payouts are harder from Egypt"],
      extras: ["Shopify Basic: $1/month for 3 months then $39/month (verified, shopify.com)"],
      yanfaa: [
        ["Shopify_Drop_Shipping", "Shopify Drop Shipping", "1h31", 4, "O", "Store setup only, 6 lessons"],
        ["eBay_Dropshipping", "eBay Dropshipping", "0h51", 3, "O", "5 setup lessons"],
        ["Amazon_FBA", "Amazon FBA", "1h44", 4, "O", "Needs an LLC; overview"],
        ["How_To_Start_Ecommerce_Business", "كيف تبدأ في التجارة الإلكترونية", "1h10", 4, "L", ""], ["E_Commerce", "E Commerce", "2h05", 4, "L", ""],
        ["E_commerce_basics", "أساسيات التجارة الالكترونية", "0h54", 4, "L", ""],
        ["E-commerce_Manual_Small_&_Medium_Businesses", "إدارة المتاجر الإلكترونية للمشاريع الصغيرة و المتوسطة", "0h54", 4, "L", ""],
        ["Branding_for_e-commerce", "العلامة التجارية للتجارة الإلكترونية", "0h42", 4, "L", ""]
      ],
      free: { name: "Shopify Learn / Shopify blog courses", url: "https://www.shopify.com/learn", rating: 7, duration: "≈ 5–10 hours", note: "" },
      paid: { name: "Not recommended yet", url: "", rating: 0, price: "—", duration: "—", note: "Spend on ads tests only once you have income." }
    },
    {
      id: "sales", name: "Sales, negotiation & finding clients", cat: "Marketing",
      overall: 7, demand: 8, pay: 6, ease: 7, speed: 9,
      summary: "Every freelancer has to sell. Short, practical sales training pays off immediately in outreach.",
      requirements: ["Nothing; just practice on real outreach"],
      pros: ["Improves every other skill's income", "Transferable"], cons: ["Mostly practice, not theory"], extras: [],
      yanfaa: [
        ["Sales-Skills", "مهارات البيع", "1h15", 6, "O", "4-step sales process; files"],
        ["Negotiation-Skills", "مهارات التفاوض", "1h06", 6, "O", "DiSC, BATNA"],
        ["Prospecting_for_Sales", "التنقيب عن العملاء", "1h10", 4, "O", "Corporate cold-calling workshop"],
        ["WhatsApp_Marketing", "التسويق عبر الواتساب", "1h21", 4, "S", "For business owners (bots, campaigns), not outreach"],
        ["Ten_Steps_To_Gain_Customer_Trust", "Ten Steps To Gain Customer Trust", "1h17", 4, "L", ""],
        ["Business_Development", "Business Development", "0h39", 4, "L", ""],
        ["Sales_Retail_Franchise", "Sales Retail & Franchise", "1h34", 4, "L", ""],
        ["Medical_Representative", "Medical Representative", "2h20", 4, "L", "Pharma sales job"]
      ],
      free: { name: "HubSpot Inbound Sales (free certificate)", url: "https://academy.hubspot.com", rating: 7, duration: "≈ 3–5 hours", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "freelancing", name: "Freelancing on platforms (Khamsat, Mostaql, Upwork)", cat: "Marketing",
      overall: 9, demand: 9, pay: 7, ease: 8, speed: 9,
      summary: "Not a skill by itself, but the know-how that turns any skill into income: profiles, gigs, proposals, pricing, withdrawals.",
      requirements: ["One sellable skill", "Verified accounts; Payoneer for withdrawals to an Egyptian bank (commonly reported route)"],
      pros: ["Directly leads to money", "Short to learn"], cons: ["Competition; reviews take time to build"], extras: [],
      yanfaa: [
        ["Freelancing_on_Arabic_Platforms", "Freelancing on Arabic Platforms", "1h59", 7, "S", "Real freelancer; Khamsat gig demo. Skip lessons 1–4"],
        ["Intro_to_Freelance", "مقدمة إلى العمل الحر عن طريق الانترنت", "1h56", 6, "O", "Platforms, proposals, portfolio"],
        ["Freelancing", "العمل الحر", "0h46", 6, "O", "Meetings, pricing, clients to avoid"],
        ["personal_branding", "التسويق الشخصي", "2h39", 6, "O", "Pricing yourself, portfolio; files"],
        ["LinkedIn_Profile_Building", "LinkedIn Profile Building", "0h55", 5, "O", "Profile optimisation"],
        ["linkedin", "Linkedin", "2h15", 5, "L", ""], ["Build_your_network_linkedin", "كيفية بناء الشبكة الخاصة بك في لينكد إن", "1h50", 5, "L", ""]
      ],
      free: { name: "Khamsat & Mostaql help centres + Upwork Academy", url: "https://khamsat.com", rating: 7, duration: "≈ 2–4 hours", note: "Official rules and fee details." },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "real-estate", name: "Real estate marketing", cat: "Marketing",
      overall: 3, demand: 5, pay: 6, ease: 6, speed: 3,
      summary: "Commission-based field sales; not a laptop-first path for you.",
      requirements: [], pros: ["High commissions"], cons: ["Field work, not laptop-based"], extras: [],
      yanfaa: [
        ["Real_Estate_Marketing", "Real Estate Marketing", "2h00", 5, "L", ""],
        ["Real_Estate_Buy_Sell_Navigator", "Real Estate Buy & Sell Navigator", "0h59", 4, "L", ""],
        ["Fundamentals_Of_Real_Estate_Dubai_edition", "Fundamentals Of Real Estate - Dubai Edition", "2h22", 5, "L", ""]
      ],
      free: { name: "—", url: "", rating: 0, duration: "—", note: "" },
      paid: { name: "—", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },

    // ---------------- CONTENT & VIDEO ----------------
    {
      id: "video-editing", name: "Video editing (Premiere, DaVinci Resolve, CapCut)", cat: "Content & Video",
      overall: 8, demand: 9, pay: 6, ease: 7, speed: 8,
      summary: "Reels, YouTube and ads need editors constantly, locally and remotely. Your laptop handles it well.",
      requirements: ["DaVinci Resolve (free) or Premiere (subscription)", "2–6 weeks to sellable short-form edits"],
      pros: ["Huge demand from creators and businesses", "Retainers with YouTubers are common"],
      cons: ["Entry prices are low", "Time-consuming revisions"],
      extras: ["Colour grading is a well-paid specialisation"],
      yanfaa: [
        ["Adobe-Premiere", "المونتاج ببرنامج أدوبي بريمير", "7h28", 7, "O", "Deep, 48 lessons with practice; files"],
        ["Video_Editing_Using_Davinci_Resolve", "المونتاج ببرنامج دافينشي", "5h51", 6, "O", "Full tool walkthrough; files"],
        ["Coloring_Using_Davinci_Resolve", "تصحيح الألوان باستخدام دافينشي", "10h03", 8, "O", "Deep colourist course (nodes, scopes)"],
        ["Video_and_audio_editing_essentials_for_content_creators", "أساسيات المونتاج والصوت لصانعي المحتوى", "2h05", 6, "O", "44 short Premiere basics lessons"],
        ["CapCut_Video_Editing", "CapCut Video Editing", "0h47", 5, "O", "Quick tool tour"],
        ["Introduction_To_Video_Production", "Introduction To Video Production", "3h06", 5, "L", ""],
        ["Video_Production_Toolkit_Intermediate", "Video Production Toolkit Intermediate", "1h54", 5, "L", ""],
        ["one_man_crew", "كيف تبدأ في صناعة الأفلام", "0h53", 4, "L", ""]
      ],
      free: { name: "Blackmagic Design official DaVinci Resolve training (free books + videos)", url: "https://www.blackmagicdesign.com/products/davinciresolve/training", rating: 9, duration: "≈ 15–30 hours per guide (estimate)", note: "Free software + free official course." },
      paid: { name: "Udemy Premiere Pro / DaVinci course (top-rated)", url: "https://www.udemy.com", rating: 7, price: "Varies by sale and region (not verified)", duration: "≈ 10–20 hours (typical)", note: "Yanfaa's Premiere and colour courses are decent; paid not really needed." }
    },
    {
      id: "motion", name: "Motion graphics & animation (After Effects)", cat: "Content & Video",
      overall: 8, demand: 8, pay: 8, ease: 4, speed: 5,
      summary: "Animated explainers, logo animations, ads. Pays better than plain editing; steeper to learn.",
      requirements: ["After Effects (subscription)", "3–6 months to a showreel"],
      pros: ["Better pay than editing", "Strong remote demand"], cons: ["Software cost", "Longer learning curve"], extras: [],
      yanfaa: [
        ["Motion-Graphics-Fundamentals", "أساسيات الموشن جرافيك", "3h56", 7, "O", "Principles + AE practice; files"],
        ["Motion_Graphics_For_Beginners", "Motion Graphics For Beginners", "3h54", 6, "O", "Full pipeline: script → voice → scenes"],
        ["Art_of_Motion_graphics", "فن التحريك - Art of Motion Graphics", "1h43", 5, "L", ""],
        ["Advanced_Motion_Graphics", "Advanced Motion Graphics", "1h55", 4, "O", "Untitled lessons"],
        ["Advanced_Motion_Graphics_2", "Advanced motion Graphics 2", "7h18", 4, "O", "33 untitled lessons"],
        ["Advanced_Motion_Graphics_3", "Advanced Motion Graphics 3", "2h10", 4, "L", ""],
        ["Character_animation_using_after_effects", "تحريك الشخصيات على الأفترإفكتس", "1h31", 6, "O", "Duik rigging, walk/run cycles"],
        ["character_animation_using_rubberhose", "Character animation using rubberhose", "2h30", 6, "L", ""],
        ["VFX_in_Adobe_After_Effects", "المؤثرات البصرية في أفتر إيفكتس", "1h46", 6, "O", "Roto, keying, tracking"],
        ["VFX_Compositing_Nuke_Fundamentals", "VFX Compositing Nuke Fundamentals", "12h19", 6, "L", "Film VFX, long"],
        ["MOHO", "MOHO", "5h26", 6, "L", ""], ["Moho_Advanced_Rigging", "بناء شخصية علي موهو - مستوى متقدم", "5h33", 6, "L", ""],
        ["Animation-basics", "أساسيات التحريك", "2h40", 5, "L", ""], ["Drawing-fundamentals-for-animation", "أساسيات الرسم للتحريك", "1h44", 5, "L", ""],
        ["Whiteboard_Animation_VideoScribe%20", "VideoScribe Whiteboard Animation", "1h35", 4, "L", ""],
        ["VideoScribe_Whiteboard_Animation", "الرسوم المتحركة باستخدام فيديو سكرايب", "3h12", 4, "L", ""]
      ],
      free: { name: "Ben Marriott & Jake in Motion (YouTube)", url: "https://www.youtube.com/@BenMarriott", rating: 9, duration: "≈ 20–40 hours (estimate)", note: "Best free After Effects teaching." },
      paid: { name: "School of Motion – After Effects Kickstart", url: "https://www.schoolofmotion.com", rating: 9, price: "Expensive (several hundred USD+); check site (not verified)", duration: "≈ 8 weeks (provider format)", note: "Industry-respected, with feedback." }
    },
    {
      id: "content-creation", name: "Short-form & YouTube content creation", cat: "Content & Video",
      overall: 6, demand: 7, pay: 5, ease: 7, speed: 4,
      summary: "Growing your own channel is a long game. Making content for businesses (reels, AI videos) pays sooner.",
      requirements: ["Phone/camera, editing app"], pros: ["Can become an asset"], cons: ["Income unpredictable and slow"], extras: [],
      yanfaa: [
        ["Reels_From_Scratch_To_Screen", "Reels From Scratch To Screen", "1h48", 6, "O", "Script → shoot → edit → post"],
        ["Content_Creation_By_AI", "Content Creation By AI", "2h14", 6, "O", "AI images, video, voice-over pipeline"],
        ["Youtube_Channel_Creation", "Youtube Channel Creation", "1h52", 5, "O", "Setup and monetisation rules"],
        ["Creating_Your_AI_Digital_Twin", "Creating Your AI Digital Twin", "0h53", 5, "O", "AI avatar videos"],
        ["how_to_shine_on_youtube_the_easy_way", "كيف تتألق في اليوتيوب بأبسط الطرق", "2h04", 5, "L", ""],
        ["Your_Journey_to_100K_follower_on_TIKTOK", "رحلتك ل ١٠٠ الف متابع على تيك توك", "1h38", 5, "L", ""],
        ["How-to-create-viral-content", "كيف تنشئ محتوى سريع الانتشار", "1h24", 5, "L", ""],
        ["Content_Secrets_Easy_Trending_Guide", "Content Secrets | Easy Trending Guide", "0h42", 4, "L", ""],
        ["Low_Budget_Content_Creation", "Low budget content creation", "0h16", 3, "L", "16 minutes"],
        ["kareemelsayedvlogs", "صناعة المحتوى المرئي", "0h43", 4, "L", ""]
      ],
      free: { name: "YouTube Creators channel (official)", url: "https://www.youtube.com/@creatorinsider", rating: 7, duration: "—", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "voice-over", name: "Voice-over", cat: "Content & Video",
      overall: 6, demand: 6, pay: 6, ease: 6, speed: 6,
      summary: "Arabic voice-over has steady demand on Khamsat and Fiverr (ads, explainers). Needs a decent mic and a good voice.",
      requirements: ["USB/XLR microphone and a quiet room (cost)"], pros: ["Sell from home", "Arabic VO is a niche"], cons: ["Depends on natural voice", "AI voices compete at the low end"], extras: [],
      yanfaa: [
        ["Voice_Over_And_Advertising", "Voice Over And Advertising", "4h42", 7, "O", "Studio, warm-up, breathing, recording"],
        ["Voice_over", "التعليق الصوتي", "1h54", 6, "O", "Voice layers, pauses, reading ads"],
        ["Knowingly_of_The_Voice_Over", "مدخل إلى معرفة عالم التعليق الصوتي", "3h03", 6, "L", ""]
      ],
      free: { name: "Voice-over tutorials on YouTube + Audacity (free)", url: "https://www.audacityteam.org", rating: 6, duration: "—", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "Yanfaa is decent here." }
    },
    {
      id: "audio", name: "Audio & podcast production", cat: "Content & Video",
      overall: 5, demand: 5, pay: 5, ease: 6, speed: 5,
      summary: "Podcast editing and audio cleanup gigs exist remotely; smaller market than video.",
      requirements: ["Headphones; Audacity (free) or Audition"], pros: ["Remote gigs"], cons: ["Smaller market"], extras: [],
      yanfaa: [
        ["Podcast-Prodcution", "صناعة البودكاست", "1h00", 5, "L", ""], ["podcast_production", "صناعة البودكاست للمنصات الرقمية", "2h40", 5, "L", ""],
        ["Basics_Of_Adobe_Audition", "اساسيات أدوبي أوديشن", "2h00", 5, "L", ""], ["Adobe_audition_advanced", "أدوبي أوديشن - مستوى متقدم", "2h00", 5, "L", ""],
        ["Fundamentals_of_adobe_audition", "Fundamentals of adobe audition", "1h02", 5, "L", ""], ["Sound_Recording", "أساسيات تسجيل الصوت", "1h03", 5, "L", ""]
      ],
      free: { name: "Audacity manual + YouTube audio cleanup tutorials", url: "https://manual.audacityteam.org", rating: 7, duration: "≈ 5–10 hours", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "photography", name: "Photography & photo editing", cat: "Content & Video",
      overall: 6, demand: 6, pay: 5, ease: 6, speed: 5,
      summary: "Product and food photography for local businesses sells; editing (Lightroom/retouch) can be done remotely.",
      requirements: ["Camera or good phone; lighting", "Lightroom (subscription) for editing"], pros: ["Local demand for product photos"], cons: ["Gear cost", "Not fully laptop-based"], extras: [],
      yanfaa: [
        ["Commercial_photography_advanced_lighting", "الإضاءة الإحترافية لتصوير المنتجات", "1h18", 7, "O", "Light theory and product setups"],
        ["lightroom_essentials", "أساسيات لايت روم", "3h10", 6, "O", "Full Lightroom basics; files"],
        ["Advanced_Photo_Retouch_2", "Advanced Photo Retouch", "2h25", 4, "O", "Untitled lessons"],
        ["food_photography", "Food Photography", "0h35", 5, "L", ""], ["food_styling", "Food Styling", "1h07", 5, "L", ""],
        ["Portrait_Photography", "Portrait Photography", "1h23", 5, "L", ""], ["Mobile_Photography", "Mobile Photography", "0h41", 4, "L", ""],
        ["Photography_basics", "Photography basics", "0h17", 3, "L", "17 minutes"], ["Basics_of_mobile_photography", "أساسيات التصوير بالموبايل", "0h17", 3, "L", "17 minutes"]
      ],
      free: { name: "PiXimperfect & Adorama TV (YouTube)", url: "https://www.youtube.com/@PiXimperfect", rating: 8, duration: "—", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "scriptwriting", name: "Scriptwriting", cat: "Content & Video",
      overall: 4, demand: 5, pay: 5, ease: 6, speed: 4,
      summary: "Scripts for ads, reels and animation. Useful alongside video or copywriting.",
      requirements: [], pros: ["Pairs with video work"], cons: ["Hard to sell alone as a beginner"], extras: [],
      yanfaa: [
        ["script_writing", "مبادئ كتابة السيناريو", "1h48", 5, "L", ""], ["Professional_Scriptwriting", "كتابة السيناريو بشكل احترافي", "2h10", 5, "L", ""],
        ["The_Origins_Of_Scriptwriting", "The Origins Of Scriptwriting", "0h58", 5, "L", ""], ["Animation_Scriptwriting", "Animation Scriptwriting", "0h24", 4, "L", ""],
        ["Comedy_Writing", "Comedy writing", "0h35", 4, "L", ""]
      ],
      free: { name: "—", url: "", rating: 0, duration: "—", note: "" },
      paid: { name: "—", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "media", name: "TV presenting & journalism", cat: "Content & Video",
      overall: 2, demand: 3, pay: 4, ease: 5, speed: 2,
      summary: "Media careers; not laptop income.",
      requirements: [], pros: [], cons: ["Not related to your goals"], extras: [],
      yanfaa: [
        ["TV_PRESENTATION", "الإعداد والتقديم التلفزيوني", "1h36", 5, "L", ""],
        ["Digital_journalism", "الصحافة الرقمية", "1h46", 5, "L", ""]
      ],
      free: { name: "—", url: "", rating: 0, duration: "—", note: "" },
      paid: { name: "—", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },

    // ---------------- BUSINESS ----------------
    {
      id: "office", name: "Office tools (Word, PowerPoint, Outlook, Access, Google apps, Notion, typing)", cat: "Business",
      overall: 5, demand: 6, pay: 3, ease: 9, speed: 7,
      summary: "Basic office skills. PowerPoint/presentation design and data entry are small gigs; mostly useful for jobs.",
      requirements: ["Microsoft Office or Google Workspace"], pros: ["Easy", "Presentation design gigs exist"], cons: ["Low pay"], extras: [],
      yanfaa: [
        ["Microsoft-word", "مايكروسوفت وورد", "1h40", 5, "L", ""], ["microsoft_word_v2", "مايكروسوفت وورد متقدم", "1h33", 5, "L", ""],
        ["microsoft-powerpoint", "مايكروسوفت باوربوينت", "1h40", 5, "L", ""], ["PowerPoint_Level_1", "باوربوينت - المستوى الأول", "1h53", 5, "L", ""],
        ["PowerPoint_Level_2", "باوربوينت - المستوى الثاني", "1h41", 5, "L", ""], ["PowerPoint_Level_3", "باوربوينت - المستوى الثالث", "1h05", 5, "L", ""],
        ["microsoft_outlook", "مايكروسوفت آوتلوك", "1h15", 4, "L", ""], ["microsoft_access", "مايكروسوفت اكسس", "1h41", 4, "L", "Access is rarely requested now"],
        ["Improve_your_productivity_using_Google_applications", "تطبيقات جوجل - Google Suite", "1h51", 5, "O", "Mostly Google Forms"],
        ["organize_and_manage_tasks_by_notion", "تنظيم وإدارة المهام باستخدام نوشن", "2h11", 5, "L", ""],
        ["Touch_Typing", "الكتابة السريعة", "2h15", 6, "O", "Touch typing method; files"]
      ],
      free: { name: "Microsoft Learn (free Office/Microsoft 365 training) + keybr.com for typing", url: "https://learn.microsoft.com/training/", rating: 8, duration: "≈ 5–10 hours", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "project-mgmt", name: "Project management (PMP basics, Agile)", cat: "Business",
      overall: 6, demand: 7, pay: 7, ease: 6, speed: 3,
      summary: "Good for later career growth (team lead, PM). Not a first-income skill for a student.",
      requirements: ["Work experience for real PM roles"], pros: ["Career growth"], cons: ["Hard to get paid without experience"], extras: [],
      yanfaa: [
        ["Project_Management_fundamentals", "إدارة المشروعات الإحترافية - Mini PMP", "4h33", 7, "O", "38 lessons, many exercises"],
        ["Project_Management", "إدارة المشروعات", "0h57", 4, "L", ""], ["Agile_Project_Management", "Agile Project Management", "0h36", 4, "L", ""],
        ["Agile_Management", "الإدارة المرنة", "1h09", 4, "L", ""], ["event_management", "تنظيم الفعاليات - Event Management", "3h14", 5, "L", ""],
        ["Event_Success_Secrets", "Event Success Secrets", "1h38", 4, "L", ""]
      ],
      free: { name: "Atlassian Agile Coach", url: "https://www.atlassian.com/agile", rating: 7, duration: "≈ 5 hours", note: "" },
      paid: { name: "Google Project Management Professional Certificate (Coursera)", url: "https://www.coursera.org", rating: 8, price: "Via Coursera Plus: $399/year or about $59/month (verified)", duration: "≈ 6 months part-time (provider estimate)", note: "" }
    },
    {
      id: "startups", name: "Entrepreneurship & startups", cat: "Business",
      overall: 4, demand: 4, pay: 5, ease: 6, speed: 2,
      summary: "Interesting for later; doesn't produce income now.",
      requirements: [], pros: ["Big-picture business thinking"], cons: ["No direct income skill"], extras: [],
      yanfaa: [
        ["Entrepreneurship", "Entrepreneurship 101", "2h17", 5, "L", ""],
        ["Start_Your_Small_Project_From_Idea_To_Profitability", "Start Your Small Project From Idea To Profitability", "2h57", 5, "L", ""],
        ["Ten_Steps_To_Start_Successful_Business", "Ten Steps To Start Successful Business", "1h55", 4, "L", ""],
        ["Mastering_investment_for_early-stage_startups", "كيفية جذب الاستثمارات للشركات الناشئة", "0h47", 4, "L", ""],
        ["investment_hacks", "كيفية جمع الاستثمارات للشركات الناشئة", "0h41", 4, "L", ""],
        ["The_art_of_pitching_startups_to_investors", "فن تقديم و عرض شركتك الناشئة للمستثمرين", "0h53", 4, "L", ""],
        ["How_to_create_a_great_financial_projections_for_startups", "التوقعات المالية لشركتك الناشئة", "1h16", 4, "L", ""],
        ["International_Business", "International Business", "3h13", 4, "L", ""]
      ],
      free: { name: "Y Combinator Startup School", url: "https://www.startupschool.org", rating: 9, duration: "≈ 10 hours", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "finance", name: "Accounting, finance & banking basics", cat: "Business",
      overall: 4, demand: 5, pay: 5, ease: 6, speed: 3,
      summary: "Personal and business finance knowledge; bookkeeping can be a remote gig with proper training.",
      requirements: [], pros: ["Useful life knowledge"], cons: ["Not your track"], extras: [],
      yanfaa: [
        ["financial_accounting_basics", "أساسيات المحاسبة المالية", "1h59", 5, "L", ""], ["Budgets_Management", "الموازنات وإدارة الأموال", "1h11", 4, "L", ""],
        ["Banking_Rights", "حقوقك البنكية من الألف إلى الياء", "1h08", 5, "L", ""], ["Global_financial_inclusion", "الشمول المالي الرقمى - الاستفادة من التكنولوجيا لزيادة الوصول", "0h37", 4, "L", ""],
        ["financial_inclusion", "تمكين الشمول المالي", "0h44", 4, "L", ""], ["How_to_work_in_a_bank", "أساسيات العمل المصرفي", "0h53", 4, "L", ""]
      ],
      free: { name: "Khan Academy Finance", url: "https://www.khanacademy.org/economics-finance-domain", rating: 8, duration: "—", note: "" },
      paid: { name: "—", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "career", name: "Job hunting, CVs & interviews", cat: "Business",
      overall: 6, demand: 6, pay: 5, ease: 9, speed: 5,
      summary: "Useful when you apply for internships. Short and practical.",
      requirements: [], pros: ["Directly helps internship applications"], cons: ["Not an income skill"], extras: [],
      yanfaa: [
        ["Effective_CV_Writing", "كتابة السيرة الذاتية بطريقة فعالة", "0h46", 5, "L", ""], ["how_to_write_a_professional_cv", "كيفية كتابة سيرة ذاتية احترافية", "0h49", 5, "L", ""],
        ["How_To_Pass_The_Personal_Interview", "كيف تستعد لمقابلة العمل", "1h01", 5, "L", ""], ["How_to_Hunt_Your_Dream_Job", "كيف تحصل على وظيفة احلامك", "0h53", 5, "L", ""],
        ["Preparing-for-job", "التأهيل لسوق العمل", "1h01", 5, "L", ""], ["Career.Advancement", "مهارات التطور الوظيفي", "2h37", 5, "L", ""],
        ["Business_Etiquette", "إتيكيت العمل", "0h35", 4, "L", ""], ["Classroom_management", "كيفية إدارة الفصل", "1h21", 2, "L", "Teaching; not relevant to you"]
      ],
      free: { name: "Tech Interview Handbook", url: "https://www.techinterviewhandbook.org", rating: 9, duration: "—", note: "CV + interview prep for tech roles." },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "customer-service", name: "Customer service & support", cat: "Business",
      overall: 5, demand: 7, pay: 4, ease: 8, speed: 7,
      summary: "Remote English-speaking support jobs exist and pay in USD, but they are shift work rather than freelancing.",
      requirements: ["Good English", "Stable internet"], pros: ["Remote jobs available"], cons: ["Shifts; low growth"], extras: [],
      yanfaa: [
        ["customer-service-foundation", "مبادئ خدمة العملاء", "0h51", 5, "L", ""], ["Phone_based_customer_service", "خدمه العملاء ومهارات التواصل الهاتفي", "0h55", 5, "L", ""],
        ["Customer_experience_and_loyalty", "تجربة وولاء العملاء", "0h45", 4, "L", ""],
        ["Sales_Customer_Service%20_Training%20_Call_Center", "التدريب على المبيعات وخدمة العملاء", "1h11", 4, "L", ""]
      ],
      free: { name: "HubSpot Customer Service courses (free)", url: "https://academy.hubspot.com", rating: 7, duration: "≈ 3 hours", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    }
  ],

  // ---------------- NOT ON YANFAA ----------------
  outside: [
    {
      id: "odoo", name: "Odoo development (business software, Python)", overall: 8, demand: 7, pay: 8, ease: 4, speed: 4,
      summary: "Customising the software companies use for sales, stock and accounting. Harder to start than web design, with fewer people competing for each job.",
      requirements: ["Python and basic databases", "Some understanding of how sales, stock and invoices work", "Odoo's own developer documentation"],
      pros: ["Odoo jobs checked on Mostaql on 6 Dec 2026 had about 15–36 offers, against 74–104 for simple websites", "Cairo companies advertise junior roles and internships"],
      cons: ["Small market: 118 jobs on Upwork, and 7 of 10 sampled wanted experts", "Budgets varied a lot, from $50 to $2,500", "One junior opening in Cairo had 127 applicants"], extras: [],
      free: { name: "Odoo official developer tutorials (Server framework 101)", url: "https://www.odoo.com/documentation/19.0/developer.html", rating: 8, duration: "Several weeks part-time (estimate)", note: "Official and practical. Learn Python basics first." },
      paid: { name: "Udemy: top-rated Odoo development course", url: "https://www.udemy.com/courses/search/?q=odoo%20development&sort=highest-rated", rating: 6, price: "Varies by sale (not verified)", duration: "Varies by course", note: "Link opens a search. Check that the course covers a recent Odoo version." }
    },
    {
      id: "react", name: "React & Next.js (modern front-end)", overall: 9, demand: 9, pay: 9, ease: 5, speed: 6,
      summary: "The most requested front-end stack in remote jobs. The natural next step after HTML/CSS/JS.",
      requirements: ["Solid JavaScript first", "2–4 months after JS basics"],
      pros: ["Top remote demand and pay", "Builds directly on your web plan"], cons: ["Must master JavaScript first"], extras: [],
      free: { name: "react.dev official tutorial + Next.js Learn", url: "https://react.dev/learn", rating: 10, duration: "≈ 20–40 hours (estimate)", note: "Official docs are excellent." },
      paid: { name: "Scrimba Pro (React path)", url: "https://scrimba.com", rating: 8, price: "$24.50/month billed yearly or $49/month (Scrimba, 2026)", duration: "Self-paced", note: "" }
    },
    {
      id: "automation", name: "Business automation (n8n, Make, Zapier, WhatsApp/AI bots)", overall: 8, demand: 9, pay: 8, ease: 6, speed: 7,
      summary: "Connecting a business's tools: form → sheet → WhatsApp → AI reply. Fast-growing, well paid, and your coding helps a lot.",
      requirements: ["n8n (self-host free) or Make/Zapier free tiers", "APIs/JSON basics (you have these)", "2–6 weeks"],
      pros: ["High value per project", "Sells to the same local businesses"], cons: ["Clients need education on what's possible"], extras: ["WhatsApp Business API setups usually need a provider account"],
      free: { name: "n8n official courses (Level 1 & 2)", url: "https://docs.n8n.io/courses/", rating: 9, duration: "≈ 6–10 hours", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "Build demos instead." }
    },
    {
      id: "ai-training", name: "AI training / data annotation (coding roles)", overall: 7, demand: 7, pay: 8, ease: 7, speed: 6,
      summary: "Rating and improving AI-written code for platforms like Outlier and DataAnnotation. Paid in USD, flexible hours.",
      requirements: ["Pass a coding assessment", "Platform must accept Egypt (Outlier lists Egypt; others unconfirmed)", "Never pay to join"],
      pros: ["USD pay, flexible", "Uses skills you already have"], cons: ["Work can be on and off", "Approval can take weeks"], extras: [],
      free: { name: "Apply directly; practise LeetCode easy/medium", url: "https://outlier.ai", rating: 7, duration: "—", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "flutter", name: "Flutter (cross-platform apps)", overall: 8, demand: 8, pay: 8, ease: 5, speed: 5,
      summary: "One codebase for Android and iOS. Popular with Egyptian and Gulf startups and freelancers.",
      requirements: ["Dart + Flutter SDK (free)", "3–5 months"], pros: ["Good freelance and job demand"], cons: ["App store fees for publishing"], extras: [],
      free: { name: "Flutter official docs + codelabs", url: "https://docs.flutter.dev", rating: 9, duration: "≈ 30–50 hours", note: "" },
      paid: { name: "Udemy Flutter & Dart complete guide", url: "https://www.udemy.com", rating: 8, price: "Varies by sale (not verified)", duration: "≈ 30+ hours", note: "" }
    },
    {
      id: "webflow-framer", name: "Webflow / Framer sites", overall: 7, demand: 7, pay: 7, ease: 7, speed: 7,
      summary: "Design-heavy marketing sites without much code. Startups pay well for good-looking Webflow/Framer sites.",
      requirements: ["Free plans to learn; client pays hosting", "2–6 weeks"], pros: ["Higher prices than WordPress at similar effort"], cons: ["Design taste matters a lot"], extras: [],
      free: { name: "Webflow University / Framer Academy", url: "https://university.webflow.com", rating: 9, duration: "≈ 10–20 hours", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "qa", name: "Software testing / QA (manual + automation)", overall: 7, demand: 7, pay: 7, ease: 7, speed: 5,
      summary: "Testing software for bugs; automation (Playwright, Selenium) pays well. A common entry door into tech jobs in Egypt.",
      requirements: ["Testing basics + one automation tool", "2–4 months"], pros: ["Good entry-level job market"], cons: ["Manual QA alone pays less"], extras: [],
      free: { name: "Playwright docs + Ministry of Testing free content", url: "https://playwright.dev", rating: 8, duration: "≈ 20–30 hours", note: "" },
      paid: { name: "ISTQB Foundation exam", url: "https://www.istqb.org", rating: 6, price: "Exam fee varies by country (not verified)", duration: "Exam ≈ 60 minutes", note: "Certificate only." }
    },
    {
      id: "tech-writing", name: "Technical writing & Arabic↔English localisation", overall: 7, demand: 7, pay: 7, ease: 7, speed: 7,
      summary: "Writing docs and translating software/marketing content. Arabic + English + tech knowledge is a strong combo.",
      requirements: ["Strong English and Arabic", "A few writing samples"], pros: ["Remote, USD-paying niche"], cons: ["Requires excellent language quality"], extras: [],
      free: { name: "Google Technical Writing courses (free)", url: "https://developers.google.com/tech-writing", rating: 9, duration: "≈ 4–6 hours", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "shopify-dev", name: "Shopify store setup (as a service)", overall: 7, demand: 8, pay: 7, ease: 7, speed: 7,
      summary: "Building and customising stores for others, not running your own. No capital needed, steady demand.",
      requirements: ["Shopify partner account (free)", "Liquid basics for customisation", "2–4 weeks"],
      pros: ["Client pays the store fees", "Good remote demand"], cons: ["Store owners can be demanding"], extras: [],
      free: { name: "Shopify Partner Academy + Shopify dev docs", url: "https://www.shopify.com/partners/academy", rating: 8, duration: "≈ 10–20 hours", note: "" },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    },
    {
      id: "devops", name: "DevOps & cloud (AWS, Docker, CI/CD)", overall: 8, demand: 8, pay: 10, ease: 4, speed: 3,
      summary: "Among the best-paid tech careers. Long path, but strong remote salaries.",
      requirements: ["Linux, networking, one scripting language", "6–12 months"], pros: ["Very high pay"], cons: ["Long road to first income"], extras: [],
      free: { name: "roadmap.sh DevOps + AWS Skill Builder + Docker docs", url: "https://roadmap.sh/devops", rating: 9, duration: "Months", note: "" },
      paid: { name: "AWS certification exams", url: "https://aws.amazon.com/certification", rating: 7, price: "Cloud Practitioner ≈ $100 (not verified for 2026)", duration: "—", note: "" }
    },
    {
      id: "python-scripts", name: "Python scripting & scraping gigs", overall: 7, demand: 7, pay: 6, ease: 8, speed: 8,
      summary: "Small automation scripts, data cleanup, web scraping (where allowed). Quick freelance wins for a CS student.",
      requirements: ["Python basics; requests, pandas", "1–3 weeks"], pros: ["Fast to sell on Khamsat/Mostaql/Upwork"], cons: ["Respect site terms; some scraping requests are not legitimate"], extras: [],
      free: { name: "Automate the Boring Stuff with Python (free online book)", url: "https://automatetheboringstuff.com", rating: 10, duration: "≈ 20–30 hours", note: "Exactly this kind of work." },
      paid: { name: "Not needed", url: "", rating: 0, price: "—", duration: "—", note: "" }
    }
  ]
};

// ---------------- PAID ALTERNATIVES (one per skill, all with links) ----------------
// Prices: Coursera Plus verified on coursera.org; others from 2026 third-party sources as labelled.
(function () {
  const CP = "Coursera Plus: $399/year or about $59/month — verified on coursera.org. One subscription covers every Coursera pick on this site.";
  const UD = "Udemy (Egypt): prices change often; a sale on 29 Nov 2026 started at E£299.99, so wait for a sale instead of paying full price. Personal Plan reported from about $13/month billed yearly (third-party).";
  const DM = "Domestika: single courses from about $9.99 on sale; yearly Plus plan reported at $99 first year, up to $329/year on renewal (sources conflict; check domestika.org).";
  const LL = "LinkedIn Learning: $39.99/month or $239.88/year (third-party 2026 sources; free trial usually offered).";
  const c = (name, url, rating, duration, note = "") => ({ name, url, rating, price: CP, duration, note });
  const u = (q, name, rating, duration, note = "") => ({ name, url: "https://www.udemy.com/courses/search/?q=" + encodeURIComponent(q) + "&sort=highest-rated", rating, price: UD, duration, note: note || "Link opens Udemy sorted by rating; pick a course with 4.6★+ and many reviews, and buy only on sale." });
  const d = (q, name, rating, duration, note = "") => ({ name, url: "https://www.domestika.org/en/search?query=" + encodeURIComponent(q), rating, price: DM, duration, note });
  const l = (q, name, rating, duration, note = "") => ({ name, url: "https://www.linkedin.com/learning/search?keywords=" + encodeURIComponent(q), rating, price: LL, duration, note });
  const cs = (q) => "https://www.coursera.org/search?query=" + encodeURIComponent(q);

  const PAID = {
    "wordpress": u("wordpress elementor", "Udemy: top-rated WordPress + Elementor course", 7, "≈ 10–20 hours video (typical)"),
    "php-backend": { name: "Laracasts subscription (PHP → Laravel)", url: "https://laracasts.com", rating: 9, price: "About $25/month (aggregator sites, 2026; check laracasts.com — Black Friday deals are common)", duration: "Self-paced; PHP for Beginners ≈ 10 h, Laravel series ≈ 20–30 h", note: "The best-known PHP/Laravel teaching anywhere." },
    "data": c("Google Data Analytics Professional Certificate", "https://www.coursera.org/professional-certificates/google-data-analytics", 8, "Google suggests ≈ 6 months at under 10 h/week", "Recognised certificate; spreadsheets, SQL, Tableau, R."),
    "excel": c("Excel Skills for Business Specialization (Macquarie)", "https://www.coursera.org/specializations/excel", 8, "4 courses, ≈ 6 months part-time (estimate)", "Structured and exercise-heavy."),
    "mobile": u("flutter dart complete guide", "Udemy: Flutter & Dart complete guide (top-rated)", 8, "≈ 30+ hours video (typical)"),
    "programming": c("Java Programming and Software Engineering Fundamentals (Duke)", "https://www.coursera.org/specializations/java-programming", 7, "5 courses, ≈ 4–5 months part-time (estimate)", "Project-based Java from a top university."),
    "linux-cloud": { name: "AWS Certified Cloud Practitioner (exam) + AWS Skill Builder", url: "https://aws.amazon.com/certification/certified-cloud-practitioner/", rating: 7, price: "Exam about $100 per attempt (not verified for 2026); Skill Builder basics are free", duration: "Prep ≈ 3–6 weeks; exam ≈ 90 minutes", note: "A certificate employers recognise." },
    "security": c("Google Cybersecurity Professional Certificate", "https://www.coursera.org/professional-certificates/google-cybersecurity", 8, "≈ 6 months part-time (provider estimate)", "Good structured entry into SOC roles."),
    "ai-tools": c("Generative AI for Everyone (DeepLearning.AI)", "https://www.coursera.org/learn/generative-ai-for-everyone", 6, "≈ 6 hours (provider estimate)", "Conceptual; building real workflows teaches more."),
    "arduino": c("Embedded systems / Arduino courses on Coursera", cs("arduino embedded systems"), 6, "Varies by course", "Opens Coursera search results."),
    "it-career": c("Google IT Support Professional Certificate", "https://www.coursera.org/professional-certificates/google-it-support", 7, "≈ 3–6 months part-time (provider estimate)", "A real entry-level IT path, not just orientation."),
    "graphic-design": c("Graphic Design Specialization (CalArts)", "https://www.coursera.org/specializations/graphic-design", 8, "5 courses, ≈ 4–6 months part-time (estimate)", "Respected art school; ends with a capstone project."),
    "logo-branding": d("logo design", "Domestika: logo & brand identity courses", 7, "≈ 3–5 hours each (typical)", "Taught by working designers, project-based."),
    "social-design": d("social media design", "Domestika: social media design courses", 6, "≈ 2–4 hours each (typical)"),
    "ui-ux": c("Google UX Design Professional Certificate", "https://www.coursera.org/professional-certificates/google-ux-design", 8, "≈ 6 months part-time (provider estimate)", "Builds 3 portfolio projects in Figma."),
    "ai-design": d("midjourney", "Domestika: AI image / Midjourney courses", 5, "≈ 2–4 hours each (typical)", "You also need a paid AI image tool subscription."),
    "3d": u("complete blender creator", "Udemy: Complete Blender Creator (GameDev.tv, top-rated)", 8, "≈ 40+ hours video (typical)"),
    "drawing": d("drawing", "Domestika: drawing & illustration courses", 7, "≈ 3–6 hours each (typical)"),
    "calligraphy": d("arabic calligraphy", "Domestika: Arabic calligraphy courses", 6, "≈ 2–5 hours each (typical)", "Few options exist; Yanfaa's Arabic-language courses may be just as good here."),
    "print": l("print production", "LinkedIn Learning: print production courses", 5, "≈ 1–3 hours each (typical)"),
    "art-direction": d("art direction", "Domestika: art direction courses", 6, "≈ 2–4 hours each (typical)"),
    "meta-ads": u("facebook ads meta ads", "Udemy: top-rated Facebook / Meta ads course", 7, "≈ 10–20 hours video (typical)", "Pick a 2025–2026 updated course (Meta's interface changes often). Optional extra: Meta Certified Digital Marketing Associate exam ≈ $99 (third-party sources)."),
    "google-ads": u("google ads", "Udemy: top-rated Google Ads course", 6, "≈ 8–15 hours video (typical)", "Google's own Skillshop (free) is usually enough."),
    "seo": c("Search Engine Optimization (SEO) Specialization (UC Davis)", "https://www.coursera.org/specializations/seo", 7, "≈ 4–6 months part-time (estimate)", "Ends with a real SEO capstone."),
    "social-media": c("Meta Social Media Marketing Professional Certificate", "https://www.coursera.org/professional-certificates/facebook-social-media-marketing", 7, "≈ 5–7 months part-time (provider estimate)", "Made by Meta; includes ads basics."),
    "digital-marketing": c("Google Digital Marketing & E-commerce Professional Certificate", "https://www.coursera.org/professional-certificates/google-digital-marketing-ecommerce", 8, "≈ 6 months part-time (provider estimate)"),
    "copywriting": u("copywriting", "Udemy: top-rated copywriting course", 6, "≈ 5–10 hours video (typical)", "Practice writing real ads matters more than any course."),
    "ecommerce": c("Google Digital Marketing & E-commerce Professional Certificate", "https://www.coursera.org/professional-certificates/google-digital-marketing-ecommerce", 7, "≈ 6 months part-time (provider estimate)", "Covers running stores and ads without risking your own capital."),
    "sales": c("Sales & prospecting certificates on Coursera (e.g. Salesforce, HubSpot)", cs("sales development representative"), 7, "≈ 2–6 months part-time (varies)", "Opens Coursera search; pick a professional certificate with high ratings."),
    "freelancing": l("freelancing", "LinkedIn Learning: freelancing courses", 5, "≈ 1–3 hours each (typical)", "Yanfaa's Arabic-platforms course fits Khamsat/Mostaql better."),
    "real-estate": c("Real estate courses on Coursera", cs("real estate"), 4, "Varies", "Not related to your goals."),
    "video-editing": u("premiere pro", "Udemy: top-rated Premiere Pro course", 7, "≈ 10–20 hours video (typical)", "Yanfaa's Premiere and DaVinci colour courses are already decent."),
    "motion": { name: "School of Motion – After Effects Kickstart", url: "https://www.schoolofmotion.com", rating: 9, price: "3 payments of $265 (from a School of Motion blog post that may be outdated; check site)", duration: "≈ 8 weeks (provider format)", note: "Industry-respected, with assignments and feedback." },
    "content-creation": d("youtube", "Domestika: YouTube & content creation courses", 6, "≈ 2–4 hours each (typical)"),
    "voice-over": u("voice over", "Udemy: top-rated voice-over course", 6, "≈ 3–8 hours video (typical)", "Yanfaa's two voice-over courses are already decent."),
    "audio": d("podcast", "Domestika: podcast & audio courses", 6, "≈ 2–4 hours each (typical)"),
    "photography": c("Photography Basics and Beyond Specialization (Michigan State)", "https://www.coursera.org/specializations/photography-basics", 7, "≈ 4–5 months part-time (estimate)"),
    "scriptwriting": c("Screenwriting / scriptwriting courses on Coursera", cs("screenwriting"), 6, "Varies", "Opens Coursera search results."),
    "media": c("Journalism courses on Coursera", cs("journalism"), 4, "Varies", "Not related to your goals."),
    "office": l("microsoft 365", "LinkedIn Learning: Microsoft 365 / PowerPoint courses", 6, "≈ 1–4 hours each (typical)"),
    "project-mgmt": c("Google Project Management Professional Certificate", "https://www.coursera.org/professional-certificates/google-project-management", 8, "≈ 6 months part-time (provider estimate)"),
    "startups": c("Entrepreneurship specializations on Coursera (e.g. Wharton)", cs("wharton entrepreneurship"), 7, "≈ 4–6 months part-time (estimate)", "Opens Coursera search results."),
    "finance": c("Financial accounting courses on Coursera", cs("financial accounting"), 7, "Varies", "Opens Coursera search results."),
    "career": c("Career Success Specialization (UC Irvine)", "https://www.coursera.org/specializations/career-success", 6, "≈ 4–6 months part-time (estimate)"),
    "customer-service": c("Customer service certificates on Coursera (e.g. Zendesk)", cs("customer service professional certificate"), 6, "≈ 2–4 months part-time (varies)", "Opens Coursera search; useful for remote support jobs."),
    // not on Yanfaa
    "automation": u("n8n automation", "Udemy: top-rated n8n / automation course", 6, "≈ 5–10 hours video (typical)", "n8n's free official courses are usually enough."),
    "ai-training": { name: "LeetCode Premium (assessment practice)", url: "https://leetcode.com/subscribe/", rating: 5, price: "Subscription; check site (not verified)", duration: "Self-paced", note: "Optional. Never pay an AI-training platform itself to join." },
    "flutter": u("flutter dart complete guide", "Udemy: Flutter & Dart complete guide (top-rated)", 8, "≈ 30+ hours video (typical)"),
    "webflow-framer": u("webflow", "Udemy: top-rated Webflow course", 6, "≈ 5–15 hours video (typical)"),
    "qa": c("Software testing & automation courses on Coursera", cs("software testing automation"), 7, "Varies", "Optional extra: ISTQB Foundation exam (fee varies by country)."),
    "tech-writing": c("Technical writing courses on Coursera", cs("technical writing"), 6, "Varies", "Google's free course is the best starting point."),
    "shopify-dev": u("shopify theme development", "Udemy: Shopify theme development course", 6, "≈ 5–15 hours video (typical)"),
    "devops": c("IBM DevOps and Software Engineering Professional Certificate", "https://www.coursera.org/professional-certificates/devops-and-software-engineering", 7, "≈ 6+ months part-time (provider estimate)"),
    "python-scripts": c("Python for Everybody Specialization (University of Michigan)", "https://www.coursera.org/specializations/python", 8, "5 courses, ≈ 8 months at a few hours/week (provider estimate)", "One of the most popular programming courses online.")
  };
  for (const s of [...window.SKILL_DATA.skills, ...window.SKILL_DATA.outside]) if (PAID[s.id]) s.paid = PAID[s.id];
})();
