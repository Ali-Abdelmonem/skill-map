// Time to first income and ways to earn, per skill id.
// learn: [low, high] focused hours from beginner to good enough for a small paid job.
// find:  [low, high] calendar days to land the first client or job AND receive the money.
// These are estimates, not measured data. Skills with no `learn` don't earn on their own; `why` says what to do instead.
window.SKILL_INCOME = {
  // Tech
  "web-frontend": { learn: [120, 250], find: [30, 90], ways: ["Fix or restyle existing sites and online stores (CSS/JS changes)", "Landing pages for businesses that already pay for ads", "Front-end internship or junior job", "Monthly maintenance for sites you've built"] },
  "wordpress": { learn: [40, 80], find: [21, 75], ways: ["Company sites and WooCommerce stores", "Speed, bug and security fixes on existing sites", "Monthly care plan: updates, backups, small edits", "Overflow work for small agencies"] },
  "php-backend": { learn: [150, 300], find: [30, 90], ways: ["Custom WordPress plugins and fixes", "Small internal systems for companies", "Junior Laravel job at an Egyptian agency"] },
  "data": { learn: [120, 220], find: [30, 90], ways: ["Power BI or Excel dashboards for small companies", "Cleaning messy data and sending monthly reports", "Data analyst internship or junior job"] },
  "excel": { learn: [30, 60], find: [14, 60], ways: ["Cleaning and summarising spreadsheets", "Custom sheets for stock, payroll or payments", "Automating a report someone makes by hand every week"] },
  "mobile": { learn: [250, 450], find: [45, 120], ways: ["Small apps for local businesses", "Fixing or updating existing apps", "Junior mobile developer job"] },
  "programming": { learn: [300, 600], find: [45, 120], ways: ["Internship, then a junior Java or .NET job", "Small desktop or internal tools for companies"] },
  "linux-cloud": { learn: [300, 600], find: [45, 120], ways: ["Moving and setting up websites on servers", "IT support or junior system admin job", "Junior cloud or DevOps job later"] },
  "security": { learn: [500, 900], find: [60, 180], ways: ["Junior security analyst (SOC) job", "Basic website security checks, only with the owner's written permission", "Bug bounty programs: unpredictable, so not a main plan"] },
  "ai-tools": { learn: [80, 160], find: [30, 90], ways: ["Connecting AI to a business's WhatsApp, store or files", "Automating one repeated office task", "Monthly fee to maintain what you set up"] },
  "arduino": { learn: [60, 120], find: [45, 150], ways: ["Prototypes for small workshops and makers", "Simple monitoring devices for shops or farms"] },
  "it-career": { why: "It helps you choose a direction but doesn't teach something you can sell. Use it to pick one of the ranked tech skills." },

  // Design
  "graphic-design": { learn: [120, 250], find: [30, 90], ways: ["Monthly design package for a small brand", "Menus, flyers, packaging and presentations", "Junior designer job at an agency"] },
  "logo-branding": { learn: [120, 220], find: [30, 90], ways: ["Logo plus colours, fonts and templates as one package", "Arabic versions of English logos", "Refreshing an old brand"] },
  "social-design": { learn: [40, 80], find: [14, 60], ways: ["Monthly package of posts and stories", "Editable Canva templates for a brand", "Ad designs for people who run ads"] },
  "ui-ux": { learn: [200, 350], find: [45, 120], ways: ["Redesigning screens of an existing app or store", "Figma designs for developers who don't design", "Internship or junior product design job"] },
  "ai-design": { learn: [30, 60], find: [30, 90], ways: ["Product images for small online stores", "Ad image variations for marketers", "Best sold together with social media design"] },
  "3d": { learn: [300, 600], find: [45, 120], ways: ["Product renders for brands", "Interior and building renders", "3D clips for ads"] },
  "drawing": { learn: [300, 700], find: [45, 150], ways: ["Commissions: portraits, characters, covers", "Illustrations for children's books or games"] },
  "calligraphy": { learn: [300, 700], find: [60, 180], ways: ["Arabic logos and wordmarks", "Commissioned pieces and gifts"] },
  "print": { learn: [60, 120], find: [45, 120], ways: ["Preparing files for print shops", "Job at a printing house"] },
  "art-direction": { why: "Agencies give this role to people with design or copywriting experience. Start with graphic design or copywriting." },

  // Marketing
  "meta-ads": { learn: [60, 120], find: [30, 90], ways: ["Running ads for a small store for a monthly fee", "Fixing the setup of an ad account that isn't working", "Junior media buyer job"], note: "You need a small ad budget to practise, yours or a client's." },
  "google-ads": { learn: [50, 100], find: [30, 90], ways: ["Search ads for clinics and service companies", "Monthly account management", "Junior media buyer job"], note: "You need a small ad budget to practise, yours or a client's." },
  "seo": { learn: [80, 160], find: [30, 90], ways: ["A one-time audit with a list of fixes", "Monthly SEO for a store or company", "Junior SEO job"] },
  "social-media": { learn: [30, 70], find: [21, 75], ways: ["Running one business's page for a monthly fee", "Part-time moderator: replying to messages and comments", "Social media job at an agency"] },
  "digital-marketing": { why: "Too broad to sell. Clients pay for one thing done well, so pick Facebook ads, SEO or copywriting." },
  "copywriting": { learn: [50, 100], find: [21, 75], ways: ["Product descriptions for online stores", "Ad and landing page text", "Monthly content for a brand", "Arabic and English versions of the same content"] },
  "ecommerce": { learn: [60, 120], find: [30, 120], ways: ["Managing products and orders for someone else's store", "Your own store, once you have money you can afford to lose"], note: "Running your own store can lose money before it makes any." },
  "sales": { learn: [20, 40], find: [14, 60], ways: ["Part-time or remote sales job with salary plus commission", "Getting clients for a freelancer or small agency for a share"], note: "Avoid commission-only offers that ask you to pay first." },
  "freelancing": { why: "This is how you sell a skill, not a skill by itself. Pair it with one of the ranked skills." },
  "real-estate": { learn: [30, 60], find: [45, 150], ways: ["Sales job with commission", "Finding leads for brokers"] },

  // Content & video
  "video-editing": { learn: [60, 120], find: [21, 75], ways: ["Reels for small brands on a monthly package", "Editing for one or two YouTubers every week", "Cutting long videos into short clips"] },
  "motion": { learn: [200, 400], find: [45, 120], ways: ["Logo animations and intros", "Explainer videos", "Motion work for agencies and editors"] },
  "content-creation": { learn: [150, 400], find: [90, 365], ways: ["Making videos for brands", "Sponsorships and ad income once you have an audience"], note: "Income depends on an audience, so this range is especially uncertain." },
  "voice-over": { learn: [40, 90], find: [21, 90], ways: ["Arabic ads and explainer videos", "Phone system recordings", "Audiobooks"], note: "You need a decent microphone and a quiet room." },
  "audio": { learn: [50, 100], find: [30, 100], ways: ["Editing podcast episodes every week", "Cleaning noisy recordings"] },
  "photography": { learn: [80, 160], find: [30, 90], ways: ["Product and food photos for local brands", "Retouching photos remotely"], note: "Shooting needs equipment and on-site work. Retouching doesn't." },
  "scriptwriting": { learn: [80, 160], find: [45, 120], ways: ["Scripts for reels and ads", "Scripts for YouTube channels"] },
  "media": { why: "This is a media career path, not something you can sell from a laptop in your free time." },

  // Business
  "office": { learn: [20, 45], find: [21, 75], ways: ["Designing and cleaning up presentations", "Formatting documents and reports", "Part-time admin or virtual assistant job"] },
  "project-mgmt": { why: "Companies want work experience before they pay you to manage projects. It's worth more after a year or two in another role." },
  "startups": { why: "Useful for running a business, but nobody pays you for knowing it. Learn a skill to sell first." },
  "finance": { learn: [120, 250], find: [45, 120], ways: ["Bookkeeping for a small shop", "Invoice and expense entry, part-time", "Junior accounting job"] },
  "career": { why: "It helps you get hired, which is useful, but it isn't a service. Use it when you apply for jobs." },
  "customer-service": { learn: [15, 40], find: [21, 75], ways: ["Part-time English chat or phone support", "Replying to customers for an online store", "Full-time support job with a monthly salary"], note: "The main requirement is your English level, not the course." },

  // Not on Yanfaa
  "odoo": { learn: [180, 350], find: [30, 100], ways: ["Small changes to a company's Odoo system", "Connecting Odoo to an online store", "Internship or junior job at an Odoo company in Cairo"] },
  "react": { learn: [300, 500], find: [45, 120], ways: ["Junior front-end job, local or remote", "Building screens for an existing product", "Dashboards for companies"] },
  "automation": { learn: [80, 160], find: [30, 90], ways: ["Automating one repeated task for a business", "Connecting stores, sheets and WhatsApp", "Monthly maintenance fee"] },
  "ai-training": { learn: [20, 60], find: [21, 90], ways: ["Paid tasks reviewing AI answers or code"], note: "You have to pass tests and may not be accepted. Work comes and goes." },
  "flutter": { learn: [250, 450], find: [45, 120], ways: ["Apps for small businesses", "Fixing existing Flutter apps", "Junior Flutter job"] },
  "webflow-framer": { learn: [60, 120], find: [30, 90], ways: ["Marketing sites for startups", "Building a designer's Figma file", "Monthly edits"] },
  "qa": { learn: [100, 200], find: [45, 120], ways: ["Internship or junior tester job", "Testing an app before launch"] },
  "tech-writing": { learn: [40, 90], find: [30, 90], ways: ["Translating apps and websites", "Help articles and user guides"] },
  "shopify-dev": { learn: [60, 120], find: [30, 90], ways: ["Setting up and styling stores on Shopify, Salla or Zid", "Small theme changes", "Monthly store updates"] },
  "devops": { learn: [500, 900], find: [60, 180], ways: ["Junior DevOps or cloud support job", "Server setup for small companies"] },
  "python-scripts": { learn: [60, 130], find: [21, 75], ways: ["Scripts that clean or convert files", "Collecting public data where the site allows it", "Automating Excel reports"] }
};
