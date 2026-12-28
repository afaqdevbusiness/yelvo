/* ============================================================
   YELVO — 14 NEW CATEGORIES × 40 WEBSITES = 560 NEW SITES
   File:   js/data-more2.js
   Load:   AFTER data-more.js, BEFORE app.js
   ============================================================

   THE BUG THAT WAS FIXED
   ─────────────────────────────────────────────────────────────
   The app reads from `window.YELVO.websites` (NOT `.sites`).
   This file pushes straight into:
     window.YELVO.categories  →  {id, name, description, subcategories}
     window.YELVO.websites    →  {name, description, url, category, subcategory, tags, featured}

   Category `id` values match an icon key in app.js (`design`,
   `productivity`, `health`, ...) so each card shows the right icon.

   HOW TO UPDATE
   ─────────────────────────────────────────────────────────────
   • Add a category  → push an object to NEW_CATEGORIES
   • Add a website   → push an object to SITES[categoryId]
   • First 3 sites in a list become the "Popular picks" chips
   • `featured: true` → also shows on the Popular Websites page
   • URLs may be bare ('canva.com') — https:// is added automatically
   • Duplicate URLs are skipped safely
   ─────────────────────────────────────────────────────────────
*/

(function () {
  'use strict';

  const yelvo = window.YELVO;
  if (!yelvo || !Array.isArray(yelvo.categories) || !Array.isArray(yelvo.websites)) {
    console.error('[Yelvo data-more2] ❌ window.YELVO not ready. Load this AFTER data.js.');
    return;
  }

  // ==========================================================
  // 1) NEW CATEGORIES — 14
  // ==========================================================
  const NEW_CATEGORIES = [
    { id: 'design',       name: 'Design & Creativity',       description: 'Graphic design, UI/UX, illustration, 3D, photo editing, icons, fonts and stock assets.',     subcategories: ['Graphic Design','UI/UX','Illustration','3D','Photo Editing','Icons & Fonts','Stock Assets','Color Tools'] },
    { id: 'productivity', name: 'Productivity',              description: 'Task managers, notes, calendars, automation, time tracking and focus tools.',                subcategories: ['Task Management','Notes','Time Tracking','Automation','Scheduling','Workspace','Focus Tools','Bookmarks'] },
    { id: 'freelancing',  name: 'Freelancing & Remote Work', description: 'Marketplaces, remote jobs, payments, invoicing and communication tools.',                   subcategories: ['Marketplaces','Remote Jobs','Payments','Accounting','Communication','Contracts','Invoicing','Communities'] },
    { id: 'finance',      name: 'Finance & Investing',       description: 'Budgeting, investing, crypto, credit, banking and financial news.',                         subcategories: ['Budgeting','Investing','Crypto','Credit','Banking','Education','News','Comparison'] },
    { id: 'health',       name: 'Health & Fitness',          description: 'Nutrition, workouts, mental health, sleep and health tracking.',                            subcategories: ['Nutrition','Fitness','Mental Health','Sleep','Tracking','Workouts','Therapy','Medical'] },
    { id: 'travel',       name: 'Travel & Adventure',        description: 'Bookings, flights, accommodation, tours, transport and travel guides.',                     subcategories: ['Booking','Flights','Accommodation','Tours','Transport','Guides','Nomad','Outdoors'] },
    { id: 'food',         name: 'Food & Recipes',            description: 'Recipes, meal kits, delivery, groceries and healthy eating.',                               subcategories: ['Recipes','Meal Kits','Delivery','Groceries','Healthy Eating','Cooking Tools','Restaurants','Supplements'] },
    { id: 'music',        name: 'Music & Audio',             description: 'Streaming, discovery, production, mastering and distribution.',                            subcategories: ['Streaming','Discovery','Lyrics','Production','Distribution','Mastering','Radio','Audio Tools'] },
    { id: 'photography',  name: 'Photography & Video',       description: 'Photo editing, video editing, stock media, streaming and AI video.',                       subcategories: ['Photo Editing','Video Editing','Stock Media','Streaming','Screen Recording','AI Video','Photography','Podcasts'] },
    { id: 'marketing',    name: 'Marketing & SEO',           description: 'SEO, email, social media, analytics, ads and landing pages.',                              subcategories: ['SEO','Email','Social Media','Analytics','Ads','Landing Pages','CRM','Content'] },
    { id: 'science',      name: 'Science & Research',        description: 'Papers, journals, data science, math and research reference tools.',                        subcategories: ['Research','Papers','Journals','Data Science','Math','Simulations','Open Access','Reference'] },
    { id: 'books',        name: 'Books & Literature',        description: 'eBooks, audiobooks, summaries, writing, poetry and study guides.',                          subcategories: ['eBooks','Audiobooks','Summaries','Writing','Poetry','Study Guides','Communities','Publishing'] },
    { id: 'gaming',       name: 'Gaming & Esports',          description: 'Game stores, streaming, news, reviews, mods, esports and stats.',                          subcategories: ['Stores','Streaming','News','Reviews','Mods','Esports','Stats','Communities'] },
    { id: 'language',     name: 'Language Learning',         description: 'Courses, apps, language exchange, tutoring, dictionaries and translation.',                 subcategories: ['Courses','Apps','Exchange','Tutoring','Dictionaries','Translation','Pronunciation','Free Lessons'] }
  ];

  // ==========================================================
  // 2) WEBSITES — 40 per category
  // ==========================================================
  const SITES = {

    // ───────────────────── DESIGN (40) ─────────────────────
    design: [
      { name: 'Canva',                description: 'Graphic design platform with templates for social media, presentations and print.', url: 'https://canva.com',                subcategory: 'Graphic Design', featured: true },
      { name: 'Figma',                description: 'Collaborative interface and UI/UX design tool with real-time editing.',            url: 'https://figma.com',                subcategory: 'UI/UX' },
      { name: 'Unsplash',             description: 'Free high-resolution stock photos, free to use for any project.',                    url: 'https://unsplash.com',             subcategory: 'Stock Assets' },
      { name: 'Dribbble',             description: 'Design inspiration community showcasing UI, branding and illustration.',            url: 'https://dribbble.com',             subcategory: 'Graphic Design' },
      { name: 'Behance',              description: 'Adobe creative portfolio showcase for designers and artists.',                        url: 'https://behance.net',              subcategory: 'Graphic Design' },
      { name: 'Adobe Creative Cloud', description: 'Professional creative suite with Photoshop, Illustrator, Premiere and more.',        url: 'https://adobe.com/creativecloud',  subcategory: 'Graphic Design' },
      { name: 'Pexels',               description: 'Free stock photos and videos with simple licensing.',                                url: 'https://pexels.com',               subcategory: 'Stock Assets' },
      { name: 'Pixabay',              description: 'Free images, videos and music for creative projects.',                               url: 'https://pixabay.com',              subcategory: 'Stock Assets' },
      { name: 'Freepik',              description: 'Free and premium vectors, icons, photos and PSD files.',                             url: 'https://freepik.com',              subcategory: 'Stock Assets' },
      { name: 'Vecteezy',             description: 'Free vectors, photos and stock assets for creatives.',                               url: 'https://vecteezy.com',             subcategory: 'Stock Assets' },
      { name: 'Placeit',              description: 'Design templates, mockups and video templates.',                                     url: 'https://placeit.net',              subcategory: 'Stock Assets' },
      { name: 'Mockup World',         description: 'Free photorealistic design mockups for showcasing work.',                            url: 'https://mockupworld.co',           subcategory: 'Stock Assets' },
      { name: 'Coolors',              description: 'Fast color palette generator for designers and developers.',                         url: 'https://coolors.co',               subcategory: 'Color Tools' },
      { name: 'Color Hunt',           description: 'Curated color palette collection for design inspiration.',                           url: 'https://colorhunt.co',             subcategory: 'Color Tools' },
      { name: 'Iconify',              description: 'Unified icon framework with 100,000+ open-source icons.',                            url: 'https://iconify.design',           subcategory: 'Icons & Fonts' },
      { name: 'Font Awesome',         description: 'Icon toolkit with thousands of icons for web projects.',                             url: 'https://fontawesome.com',          subcategory: 'Icons & Fonts' },
      { name: 'Flaticon',             description: 'Database of free vector icons in multiple formats.',                                 url: 'https://flaticon.com',             subcategory: 'Icons & Fonts' },
      { name: 'Google Fonts',         description: 'Free, open-source web fonts ready to embed.',                                        url: 'https://fonts.google.com',         subcategory: 'Icons & Fonts' },
      { name: 'Font Squirrel',        description: 'Hand-picked free fonts for personal and commercial use.',                            url: 'https://fontsquirrel.com',         subcategory: 'Icons & Fonts' },
      { name: 'Blender',              description: 'Free and open-source 3D creation suite for modeling and animation.',                 url: 'https://blender.org',              subcategory: '3D' },
      { name: 'Spline',               description: 'Browser-based 3D design tool for interactive web experiences.',                      url: 'https://spline.design',            subcategory: '3D' },
      { name: 'Sketchfab',            description: 'Platform to publish, share and discover 3D models.',                                 url: 'https://sketchfab.com',            subcategory: '3D' },
      { name: 'Penpot',               description: 'Open-source design and prototyping platform, Figma alternative.',                    url: 'https://penpot.app',               subcategory: 'UI/UX' },
      { name: 'Photopea',             description: 'Free online Photoshop-like image editor in the browser.',                            url: 'https://photopea.com',             subcategory: 'Photo Editing' },
      { name: 'Remove.bg',            description: 'Automatic background remover for photos in one click.',                              url: 'https://remove.bg',                subcategory: 'Photo Editing' },
      { name: 'TinyPNG',              description: 'Smart image compression that keeps visual quality.',                                 url: 'https://tinypng.com',              subcategory: 'Photo Editing' },
      { name: 'iLoveIMG',             description: 'Free image tools: resize, crop, convert and compress.',                              url: 'https://iloveimg.com',             subcategory: 'Photo Editing' },
      { name: 'GIMP',                 description: 'Free open-source image editor for photo retouching.',                               url: 'https://gimp.org',                 subcategory: 'Photo Editing' },
      { name: 'unDraw',               description: 'Open-source illustrations with customizable colors.',                                url: 'https://undraw.co',                subcategory: 'Illustration' },
      { name: 'Blush',                description: 'Customizable illustrations for any design project.',                                 url: 'https://blush.design',             subcategory: 'Illustration' },
      { name: 'Lottiefiles',          description: 'Free and premium Lottie animations for web and apps.',                               url: 'https://lottiefiles.com',          subcategory: 'Illustration' },
      { name: 'Rive',                 description: 'Interactive animation tool for web and mobile.',                                     url: 'https://rive.app',                 subcategory: 'Illustration' },
      { name: 'Krita',                description: 'Free open-source digital painting software.',                                        url: 'https://krita.org',                subcategory: 'Illustration' },
      { name: 'Inkscape',             description: 'Free vector graphics editor, Illustrator alternative.',                              url: 'https://inkscape.org',             subcategory: 'Illustration' },
      { name: 'Visme',                description: 'Visual content creator for infographics and presentations.',                         url: 'https://visme.co',                 subcategory: 'Graphic Design' },
      { name: 'VistaCreate',          description: 'Online graphic design tool with templates.',                                         url: 'https://create.vista.com',         subcategory: 'Graphic Design' },
      { name: 'Adobe Express',        description: 'Quick design tool for social posts and flyers.',                                     url: 'https://express.adobe.com',        subcategory: 'Graphic Design' },
      { name: 'Looka',                description: 'AI-powered logo design and brand kit generator.',                                    url: 'https://looka.com',                subcategory: 'Graphic Design' },
      { name: 'Pinterest',            description: 'Visual discovery platform for design and creative inspiration.',                      url: 'https://pinterest.com',            subcategory: 'Graphic Design' }
    ],

    // ───────────────────── PRODUCTIVITY (40) ─────────────────────
    productivity: [
      { name: 'Notion',           description: 'All-in-one workspace for notes, tasks, wikis and databases.',         url: 'https://notion.so',           subcategory: 'Workspace',        featured: true },
      { name: 'Todoist',          description: 'Task manager with natural-language input and project views.',         url: 'https://todoist.com',         subcategory: 'Task Management' },
      { name: 'Obsidian',         description: 'Local-first markdown knowledge base with graph view.',                url: 'https://obsidian.md',         subcategory: 'Notes' },
      { name: 'Trello',           description: 'Visual Kanban boards for simple project management.',                 url: 'https://trello.com',          subcategory: 'Task Management' },
      { name: 'Asana',            description: 'Work management platform for teams with timelines and goals.',        url: 'https://asana.com',           subcategory: 'Task Management' },
      { name: 'ClickUp',          description: 'All-in-one productivity platform with docs, tasks and chat.',         url: 'https://clickup.com',         subcategory: 'Workspace' },
      { name: 'Monday.com',       description: 'Work OS for managing projects, workflows and teams.',                 url: 'https://monday.com',          subcategory: 'Workspace' },
      { name: 'Evernote',         description: 'Note-taking app for capturing and organizing ideas.',                 url: 'https://evernote.com',        subcategory: 'Notes' },
      { name: 'Roam Research',    description: 'Bidirectional linking note-taking tool for networked thought.',       url: 'https://roamresearch.com',    subcategory: 'Notes' },
      { name: 'Google Keep',      description: 'Simple notes app synced across Google services.',                     url: 'https://keep.google.com',     subcategory: 'Notes' },
      { name: 'Microsoft To Do',  description: 'Microsoft task list with reminders and My Day view.',                 url: 'https://todo.microsoft.com',  subcategory: 'Task Management' },
      { name: 'TickTick',         description: 'To-do app with Pomodoro timer and habit tracking.',                   url: 'https://ticktick.com',        subcategory: 'Task Management' },
      { name: 'Forest',           description: 'Focus timer that plants trees while you stay productive.',            url: 'https://forestapp.cc',        subcategory: 'Focus Tools' },
      { name: 'Pomofocus',        description: 'Free browser-based Pomodoro timer.',                                  url: 'https://pomofocus.io',        subcategory: 'Focus Tools' },
      { name: 'Freedom',          description: 'Block distracting websites and apps across devices.',                 url: 'https://freedom.to',          subcategory: 'Focus Tools' },
      { name: 'Cold Turkey',      description: 'Powerful distraction blocker for Windows and Mac.',                   url: 'https://getcoldturkey.com',   subcategory: 'Focus Tools' },
      { name: 'RescueTime',       description: 'Automatic time tracking and distraction insights.',                   url: 'https://rescuetime.com',      subcategory: 'Time Tracking' },
      { name: 'Toggl',            description: 'Simple time tracking for teams and freelancers.',                     url: 'https://toggl.com',           subcategory: 'Time Tracking' },
      { name: 'Clockify',         description: 'Free time tracker for teams and individuals.',                        url: 'https://clockify.me',         subcategory: 'Time Tracking' },
      { name: 'Toggl Track',      description: 'Time tracking app with detailed reports and sync.',                   url: 'https://toggl.com/track',     subcategory: 'Time Tracking' },
      { name: 'Calendly',         description: 'Automated scheduling links for meetings and interviews.',             url: 'https://calendly.com',        subcategory: 'Scheduling' },
      { name: 'Cal.com',          description: 'Open-source scheduling platform, Calendly alternative.',              url: 'https://cal.com',             subcategory: 'Scheduling' },
      { name: 'Doodle',           description: 'Easy group polling for finding meeting times.',                       url: 'https://doodle.com',          subcategory: 'Scheduling' },
      { name: 'Google Calendar',  description: 'Free calendar with sharing and reminders.',                           url: 'https://calendar.google.com', subcategory: 'Scheduling' },
      { name: 'Zapier',           description: 'No-code automation connecting 6,000+ apps.',                          url: 'https://zapier.com',          subcategory: 'Automation' },
      { name: 'Make',             description: 'Visual automation platform for complex workflows.',                   url: 'https://make.com',            subcategory: 'Automation' },
      { name: 'IFTTT',            description: 'Simple if-this-then-that automation for everyday apps.',               url: 'https://ifttt.com',           subcategory: 'Automation' },
      { name: 'n8n',              description: 'Open-source workflow automation with self-hosting.',                  url: 'https://n8n.io',              subcategory: 'Automation' },
      { name: 'Airtable',         description: 'Spreadsheet-database hybrid for managing anything.',                  url: 'https://airtable.com',        subcategory: 'Workspace' },
      { name: 'Google Sheets',    description: 'Free collaborative spreadsheets in the cloud.',                       url: 'https://sheets.google.com',   subcategory: 'Workspace' },
      { name: 'Coda',             description: 'All-in-one doc platform with tables and automations.',                url: 'https://coda.io',             subcategory: 'Workspace' },
      { name: 'Craft',            description: 'Beautiful native documents and notes for Mac/iOS.',                   url: 'https://craft.do',            subcategory: 'Notes' },
      { name: 'Bear',             description: 'Elegant markdown notes app for Apple devices.',                       url: 'https://bear.app',            subcategory: 'Notes' },
      { name: 'Logseq',           description: 'Open-source knowledge base with block references.',                   url: 'https://logseq.com',          subcategory: 'Notes' },
      { name: 'Anytype',          description: 'Local-first, encrypted workspace and knowledge base.',                url: 'https://anytype.io',          subcategory: 'Notes' },
      { name: 'Superhuman',       description: 'Blazing-fast email client with AI assistance.',                       url: 'https://superhuman.com',      subcategory: 'Workspace' },
      { name: 'Spark',            description: 'Smart email client for teams and individuals.',                       url: 'https://sparkmailapp.com',    subcategory: 'Workspace' },
      { name: 'Raindrop.io',      description: 'All-in-one bookmark manager with collections and tags.',              url: 'https://raindrop.io',         subcategory: 'Bookmarks' },
      { name: 'Pocket',           description: 'Save articles, videos and stories to read later.',                    url: 'https://getpocket.com',       subcategory: 'Bookmarks' },
      { name: 'Matter',           description: 'Reading app that helps you read better and faster.',                  url: 'https://getmatter.com',       subcategory: 'Bookmarks' }
    ],

    // ───────────────────── FREELANCING (40) ─────────────────────
    freelancing: [
      { name: 'Upwork',           description: 'Large freelance marketplace for jobs across many fields.',      url: 'https://upwork.com',           subcategory: 'Marketplaces',  featured: true },
      { name: 'Fiverr',           description: 'Freelance services marketplace with gig-based pricing.',        url: 'https://fiverr.com',           subcategory: 'Marketplaces' },
      { name: 'Toptal',           description: 'Elite freelance network for developers and designers.',         url: 'https://toptal.com',           subcategory: 'Marketplaces' },
      { name: 'Freelancer',       description: 'Global freelance marketplace with contests and bidding.',       url: 'https://freelancer.com',       subcategory: 'Marketplaces' },
      { name: 'Guru',             description: 'Freelance marketplace with secure payments.',                   url: 'https://guru.com',             subcategory: 'Marketplaces' },
      { name: 'PeoplePerHour',    description: 'UK-based freelance marketplace for short and long projects.',   url: 'https://peopleperhour.com',    subcategory: 'Marketplaces' },
      { name: '99designs',        description: 'Design contests and freelance design marketplace.',             url: 'https://99designs.com',        subcategory: 'Marketplaces' },
      { name: 'Contra',           description: 'Commission-free freelance marketplace with portfolio.',         url: 'https://contra.com',           subcategory: 'Marketplaces' },
      { name: 'Braintrust',       description: 'Talent-owned freelance network with zero fees for talent.',      url: 'https://usebraintrust.com',    subcategory: 'Marketplaces' },
      { name: 'Arc',              description: 'Remote developer jobs at vetted companies worldwide.',           url: 'https://arc.dev',              subcategory: 'Remote Jobs' },
      { name: 'Remote OK',        description: 'Remote job board aggregating from many sources.',                url: 'https://remoteok.com',         subcategory: 'Remote Jobs' },
      { name: 'We Work Remotely', description: 'Largest remote work job board for tech and design.',             url: 'https://weworkremotely.com',   subcategory: 'Remote Jobs' },
      { name: 'Remotive',         description: 'Curated remote jobs and remote work resources.',                 url: 'https://remotive.com',         subcategory: 'Remote Jobs' },
      { name: 'Himalayas',        description: 'Remote job board with a clean, searchable interface.',           url: 'https://himalayas.app',        subcategory: 'Remote Jobs' },
      { name: 'FlexJobs',         description: 'Pre-screened remote and flexible job listings.',                 url: 'https://flexjobs.com',         subcategory: 'Remote Jobs' },
      { name: 'Remote.co',        description: 'Remote work resources and job listings.',                        url: 'https://remote.co',            subcategory: 'Remote Jobs' },
      { name: 'Nomad List',       description: 'Data on cities for remote workers and digital nomads.',          url: 'https://nomadlist.com',        subcategory: 'Communities' },
      { name: 'Levels.fyi',       description: 'Verified salary and level data across tech companies.',          url: 'https://levels.fyi',           subcategory: 'Remote Jobs' },
      { name: 'Glassdoor',        description: 'Company reviews, salaries and interview insights.',              url: 'https://glassdoor.com',        subcategory: 'Remote Jobs' },
      { name: 'PayScale',         description: 'Salary data and compensation research.',                         url: 'https://payscale.com',         subcategory: 'Remote Jobs' },
      { name: 'Wise',             description: 'Cheap international money transfers and multi-currency.',        url: 'https://wise.com',             subcategory: 'Payments' },
      { name: 'Payoneer',         description: 'Global payment platform for freelancers and businesses.',        url: 'https://payoneer.com',         subcategory: 'Payments' },
      { name: 'Deel',             description: 'Global payroll and compliance for remote teams.',                url: 'https://deel.com',             subcategory: 'Payments' },
      { name: 'Remote.com',       description: 'Global HR platform for hiring internationally.',                 url: 'https://remote.com',           subcategory: 'Payments' },
      { name: 'Oyster',           description: 'Global employment platform for distributed teams.',               url: 'https://oysterhr.com',         subcategory: 'Payments' },
      { name: 'AND.CO',           description: 'Freelance business tools: contracts, invoices, time.',            url: 'https://and.co',               subcategory: 'Invoicing' },
      { name: 'Bonsai',           description: 'All-in-one freelance business suite: contracts, invoices.',       url: 'https://hellobonsai.com',      subcategory: 'Invoicing' },
      { name: 'FreshBooks',       description: 'Cloud accounting for freelancers and small businesses.',         url: 'https://freshbooks.com',       subcategory: 'Accounting' },
      { name: 'Wave',             description: 'Free accounting and invoicing for small businesses.',            url: 'https://waveapps.com',         subcategory: 'Accounting' },
      { name: 'QuickBooks',       description: 'Accounting software for freelancers and businesses.',            url: 'https://quickbooks.intuit.com', subcategory: 'Accounting' },
      { name: 'Loom',             description: 'Quick video messaging for async team communication.',            url: 'https://loom.com',             subcategory: 'Communication' },
      { name: 'Zoom',             description: 'Video conferencing for meetings and webinars.',                  url: 'https://zoom.us',              subcategory: 'Communication' },
      { name: 'Google Meet',      description: 'Free video calls integrated with Google Workspace.',              url: 'https://meet.google.com',      subcategory: 'Communication' },
      { name: 'Slack',            description: 'Channel-based team chat for remote teams.',                       url: 'https://slack.com',            subcategory: 'Communication' },
      { name: 'Discord',          description: 'Voice, video and text chat for communities.',                     url: 'https://discord.com',          subcategory: 'Communication' },
      { name: 'Twist',            description: 'Async team chat designed for remote teams.',                      url: 'https://twist.com',            subcategory: 'Communication' },
      { name: 'Miro',             description: 'Online collaborative whiteboard for visual thinking.',            url: 'https://miro.com',             subcategory: 'Communication' },
      { name: 'Mural',            description: 'Digital whiteboard for collaborative design thinking.',           url: 'https://mural.co',             subcategory: 'Communication' },
      { name: 'Docusign',         description: 'Electronic signatures and contract management.',                  url: 'https://docusign.com',         subcategory: 'Contracts' },
      { name: 'HelloSign',        description: 'Simple eSignature tool for freelancers.',                         url: 'https://hellosign.com',        subcategory: 'Contracts' }
    ],

    // ───────────────────── FINANCE (40) ─────────────────────
    finance: [
      { name: 'Mint',                description: 'Personal finance app for budgeting and tracking.',             url: 'https://mint.intuit.com',        subcategory: 'Budgeting' },
      { name: 'YNAB',                description: 'Zero-based budgeting app with a strong method.',                url: 'https://ynab.com',               subcategory: 'Budgeting',   featured: true },
      { name: 'NerdWallet',          description: 'Financial advice and product comparisons.',                     url: 'https://nerdwallet.com',         subcategory: 'Comparison' },
      { name: 'Personal Capital',    description: 'Free net worth tracker and wealth management.',                 url: 'https://personalcapital.com',    subcategory: 'Investing' },
      { name: 'Robinhood',           description: 'Commission-free stock, ETF and crypto trading.',                url: 'https://robinhood.com',          subcategory: 'Investing' },
      { name: 'Acorns',              description: 'Micro-investing app that invests your spare change.',           url: 'https://acorns.com',             subcategory: 'Investing' },
      { name: 'Betterment',          description: 'Automated investing and robo-advisor platform.',                url: 'https://betterment.com',         subcategory: 'Investing' },
      { name: 'Wealthfront',         description: 'Automated investment and cash management.',                     url: 'https://wealthfront.com',        subcategory: 'Investing' },
      { name: 'Fidelity',            description: 'Brokerage, retirement and investment services.',                url: 'https://fidelity.com',           subcategory: 'Investing' },
      { name: 'Vanguard',            description: 'Low-cost index funds and investment services.',                 url: 'https://vanguard.com',           subcategory: 'Investing' },
      { name: 'Charles Schwab',      description: 'Brokerage and banking with low fees.',                          url: 'https://schwab.com',             subcategory: 'Investing' },
      { name: 'E*TRADE',             description: 'Online brokerage for stocks, options and ETFs.',                url: 'https://etrade.com',             subcategory: 'Investing' },
      { name: 'Interactive Brokers', description: 'Global brokerage for active traders and investors.',            url: 'https://interactivebrokers.com', subcategory: 'Investing' },
      { name: 'TradingView',         description: 'Advanced charts and trading community.',                        url: 'https://tradingview.com',        subcategory: 'Investing' },
      { name: 'Finviz',              description: 'Stock screener and market analysis tool.',                      url: 'https://finviz.com',             subcategory: 'Investing' },
      { name: 'StockAnalysis',       description: 'Free stock data, financials and analysis.',                     url: 'https://stockanalysis.com',      subcategory: 'Investing' },
      { name: 'Macrotrends',         description: 'Long-term financial data and charts.',                          url: 'https://macrotrends.com',        subcategory: 'Investing' },
      { name: 'Coinbase',            description: 'Beginner-friendly cryptocurrency exchange.',                    url: 'https://coinbase.com',           subcategory: 'Crypto' },
      { name: 'Binance',             description: 'Large crypto exchange with many trading pairs.',                url: 'https://binance.com',            subcategory: 'Crypto' },
      { name: 'Kraken',              description: 'Secure crypto exchange with advanced features.',                url: 'https://kraken.com',             subcategory: 'Crypto' },
      { name: 'Crypto.com',          description: 'Crypto exchange, wallet and card platform.',                    url: 'https://crypto.com',             subcategory: 'Crypto' },
      { name: 'Gemini',              description: 'Regulated crypto exchange with a strong security record.',      url: 'https://gemini.com',             subcategory: 'Crypto' },
      { name: 'Credit Karma',        description: 'Free credit scores, reports and financial offers.',             url: 'https://creditkarma.com',        subcategory: 'Credit' },
      { name: 'Credit Sesame',       description: 'Free credit monitoring and score tracking.',                    url: 'https://creditsesame.com',       subcategory: 'Credit' },
      { name: 'Experian',            description: 'Credit reports, scores and identity protection.',               url: 'https://experian.com',           subcategory: 'Credit' },
      { name: 'AnnualCreditReport',  description: 'Official source for free U.S. credit reports.',                url: 'https://annualcreditreport.com', subcategory: 'Credit' },
      { name: 'Bankrate',            description: 'Financial rates, calculators and product reviews.',             url: 'https://bankrate.com',           subcategory: 'Comparison' },
      { name: 'WalletHub',           description: 'Financial product comparisons and reviews.',                    url: 'https://wallethub.com',          subcategory: 'Comparison' },
      { name: 'LendingTree',         description: 'Loan and credit card comparison platform.',                     url: 'https://lendingtree.com',        subcategory: 'Comparison' },
      { name: 'Investopedia',        description: 'Financial education, dictionary and investing articles.',       url: 'https://investopedia.com',       subcategory: 'Education' },
      { name: 'Morningstar',         description: 'Independent investment research and fund ratings.',             url: 'https://morningstar.com',        subcategory: 'Education' },
      { name: 'The Motley Fool',     description: 'Investment advice and stock recommendations.',                  url: 'https://fool.com',               subcategory: 'Education' },
      { name: 'Zacks',               description: 'Stock research and earnings estimates.',                        url: 'https://zacks.com',              subcategory: 'Education' },
      { name: 'Seeking Alpha',       description: 'Crowd-sourced stock analysis and investment research.',         url: 'https://seekingalpha.com',       subcategory: 'News' },
      { name: 'Yahoo Finance',       description: 'Stock quotes, financial news and portfolio tracking.',          url: 'https://finance.yahoo.com',      subcategory: 'News' },
      { name: 'MarketWatch',         description: 'Real-time market news and financial data.',                     url: 'https://marketwatch.com',        subcategory: 'News' },
      { name: 'Bloomberg',           description: 'Business and financial news from around the world.',             url: 'https://bloomberg.com',          subcategory: 'News' },
      { name: 'CNBC',                description: 'Business news and market coverage.',                            url: 'https://cnbc.com',               subcategory: 'News' },
      { name: 'SoFi',                description: 'Digital banking, loans and investing platform.',                url: 'https://sofi.com',               subcategory: 'Banking' },
      { name: 'Wise',                description: 'Multi-currency account and international transfers.',           url: 'https://wise.com',               subcategory: 'Banking' }
    ],

    // ───────────────────── HEALTH (40) ─────────────────────
    health: [
      { name: 'MyFitnessPal',   description: 'Calorie counter and food diary with huge database.',       url: 'https://myfitnesspal.com',   subcategory: 'Nutrition',     featured: true },
      { name: 'Strava',         description: 'Social network for runners and cyclists.',                 url: 'https://strava.com',         subcategory: 'Fitness' },
      { name: 'Calm',           description: 'Meditation and sleep app with guided sessions.',           url: 'https://calm.com',           subcategory: 'Mental Health' },
      { name: 'Lose It!',       description: 'Weight loss app with calorie tracking and coaching.',      url: 'https://loseit.com',         subcategory: 'Nutrition' },
      { name: 'Cronometer',     description: 'Detailed nutrition tracking with 80+ micronutrients.',      url: 'https://cronometer.com',     subcategory: 'Nutrition' },
      { name: 'Yazio',          description: 'Food tracker with fasting plans and recipes.',             url: 'https://yazio.com',          subcategory: 'Nutrition' },
      { name: 'Lifesum',        description: 'Nutrition and diet planning app.',                         url: 'https://lifesum.com',        subcategory: 'Nutrition' },
      { name: 'Noom',           description: 'Psychology-based weight loss program.',                    url: 'https://noom.com',           subcategory: 'Nutrition' },
      { name: 'WeightWatchers', description: 'Points-based weight loss program with community.',         url: 'https://ww.com',             subcategory: 'Nutrition' },
      { name: 'Fitbit',         description: 'Wearable fitness trackers and companion app.',             url: 'https://fitbit.com',         subcategory: 'Tracking' },
      { name: 'Garmin Connect', description: 'Fitness tracking dashboard for Garmin devices.',           url: 'https://connect.garmin.com', subcategory: 'Tracking' },
      { name: 'Oura',           description: 'Smart ring for sleep and recovery tracking.',              url: 'https://ouraring.com',       subcategory: 'Tracking' },
      { name: 'Whoop',          description: 'Wearable strap focused on recovery and strain.',           url: 'https://whoop.com',          subcategory: 'Tracking' },
      { name: 'Nike Run Club',  description: 'Free running app with guided runs and coaching.',          url: 'https://nike.com/nrc',       subcategory: 'Fitness' },
      { name: 'Runkeeper',      description: 'GPS run tracking and training plans.',                     url: 'https://runkeeper.com',      subcategory: 'Fitness' },
      { name: 'MapMyRun',       description: 'Run tracking and route mapping app.',                      url: 'https://mapmyrun.com',       subcategory: 'Fitness' },
      { name: 'Jefit',          description: 'Workout tracking and planning app.',                       url: 'https://jefit.com',          subcategory: 'Fitness' },
      { name: 'Hevy',           description: 'Simple, modern workout tracker for gym-goers.',            url: 'https://hevy.com',           subcategory: 'Fitness' },
      { name: 'Apple Fitness+', description: 'Guided workouts with Apple Watch integration.',            url: 'https://apple.com/fitness',  subcategory: 'Workouts' },
      { name: 'Peloton',        description: 'Connected fitness classes for bike, tread and app.',       url: 'https://onepeloton.com',     subcategory: 'Workouts' },
      { name: 'Beachbody',      description: 'Streaming workout programs like P90X and Insanity.',       url: 'https://beachbodyondemand.com', subcategory: 'Workouts' },
      { name: 'Daily Burn',     description: 'Daily streaming workouts for all fitness levels.',         url: 'https://dailyburn.com',      subcategory: 'Workouts' },
      { name: 'Fitness Blender', description: 'Free full-length workout videos.',                        url: 'https://fitnessblender.com', subcategory: 'Workouts' },
      { name: 'Nike Training',  description: 'Free training app with workouts from Nike coaches.',       url: 'https://nike.com/ntc',       subcategory: 'Workouts' },
      { name: 'Seven',          description: '7-minute workout app with no equipment needed.',           url: 'https://seven.app',          subcategory: 'Workouts' },
      { name: 'Freeletics',     description: 'AI-powered fitness coach and workout plans.',              url: 'https://freeletics.com',     subcategory: 'Workouts' },
      { name: 'Headspace',      description: 'Meditation and mindfulness app for all levels.',           url: 'https://headspace.com',      subcategory: 'Mental Health' },
      { name: 'Insight Timer',  description: 'Free meditation app with thousands of teachers.',          url: 'https://insighttimer.com',   subcategory: 'Mental Health' },
      { name: 'Ten Percent',    description: 'Meditation app with practical, secular approach.',         url: 'https://tenpercent.com',     subcategory: 'Mental Health' },
      { name: 'Balance',        description: 'Personalized meditation app.',                             url: 'https://balanceapp.com',     subcategory: 'Mental Health' },
      { name: 'BetterHelp',     description: 'Online therapy platform with licensed therapists.',        url: 'https://betterhelp.com',     subcategory: 'Therapy' },
      { name: 'Talkspace',      description: 'Online therapy and psychiatry services.',                  url: 'https://talkspace.com',      subcategory: 'Therapy' },
      { name: 'Cerebral',       description: 'Online mental health care with therapy and medication.',   url: 'https://cerebral.com',       subcategory: 'Therapy' },
      { name: 'Sleep Cycle',    description: 'Smart alarm that wakes you during light sleep.',           url: 'https://sleepcycle.com',     subcategory: 'Sleep' },
      { name: 'Pzizz',          description: 'App that generates sleep and nap audio.',                  url: 'https://pzizz.com',          subcategory: 'Sleep' },
      { name: 'Rise',           description: 'Sleep tracking and energy management app.',                url: 'https://rise.com',           subcategory: 'Sleep' },
      { name: 'Levels',         description: 'Continuous glucose monitoring for metabolic health.',      url: 'https://levelshealth.com',   subcategory: 'Medical' },
      { name: 'Function Health', description: 'Comprehensive lab testing and health insights.',          url: 'https://functionhealth.com', subcategory: 'Medical' },
      { name: 'WebMD',          description: 'Health information, symptom checker and drug database.',   url: 'https://webmd.com',          subcategory: 'Medical' },
      { name: 'Mayo Clinic',    description: 'Trusted medical information and health guides.',           url: 'https://mayoclinic.org',     subcategory: 'Medical' }
    ],

    // ───────────────────── TRAVEL (40) ─────────────────────
    travel: [
      { name: 'Booking.com',         description: 'Hotel and accommodation booking worldwide.',            url: 'https://booking.com',             subcategory: 'Accommodation', featured: true },
      { name: 'Skyscanner',          description: 'Flight, hotel and car rental comparison.',              url: 'https://skyscanner.com',          subcategory: 'Flights' },
      { name: 'Airbnb',              description: 'Vacation rentals and unique stays worldwide.',          url: 'https://airbnb.com',              subcategory: 'Accommodation' },
      { name: 'Expedia',             description: 'Flights, hotels, car rentals and packages.',            url: 'https://expedia.com',             subcategory: 'Booking' },
      { name: 'Hotels.com',          description: 'Hotel booking with rewards program.',                   url: 'https://hotels.com',              subcategory: 'Accommodation' },
      { name: 'Kayak',               description: 'Travel search engine for flights, hotels and cars.',    url: 'https://kayak.com',               subcategory: 'Flights' },
      { name: 'Google Flights',      description: 'Fast flight search with price tracking.',               url: 'https://google.com/travel/flights', subcategory: 'Flights' },
      { name: 'Momondo',             description: 'Flight search with price comparison and insights.',     url: 'https://momondo.com',             subcategory: 'Flights' },
      { name: 'Hopper',              description: 'Flight price prediction and booking app.',              url: 'https://hopper.com',              subcategory: 'Flights' },
      { name: "Scott's Cheap Flights", description: 'Email alerts for mistake fares and deals.',           url: 'https://scottscheapflights.com',  subcategory: 'Flights' },
      { name: 'TripAdvisor',         description: 'Travel reviews for hotels, restaurants and attractions.', url: 'https://tripadvisor.com',         subcategory: 'Guides' },
      { name: 'Yelp',                description: 'Local business and restaurant reviews.',                url: 'https://yelp.com',                subcategory: 'Guides' },
      { name: 'Lonely Planet',       description: 'Travel guides and destination information.',            url: 'https://lonelyplanet.com',        subcategory: 'Guides' },
      { name: 'Rick Steves',         description: 'European travel guides and resources.',                 url: 'https://ricksteves.com',          subcategory: 'Guides' },
      { name: 'Nomadic Matt',        description: 'Budget travel blog and resources.',                     url: 'https://nomadicmatt.com',         subcategory: 'Guides' },
      { name: 'Atlas Obscura',       description: 'Guide to hidden and unusual places worldwide.',         url: 'https://atlasobscura.com',        subcategory: 'Guides' },
      { name: 'Wanderlog',           description: 'Trip planner with maps and itinerary building.',        url: 'https://wanderlog.com',           subcategory: 'Guides' },
      { name: 'TripIt',              description: 'Organizes all your travel plans in one place.',         url: 'https://tripit.com',              subcategory: 'Guides' },
      { name: 'The Points Guy',      description: 'Travel rewards and points strategy guide.',             url: 'https://thepointsguy.com',        subcategory: 'Guides' },
      { name: 'Culture Trip',        description: 'Travel and culture content and recommendations.',       url: 'https://theculturetrip.com',      subcategory: 'Guides' },
      { name: 'Matador Network',     description: 'Travel media and community for adventurers.',           url: 'https://matadornetwork.com',      subcategory: 'Guides' },
      { name: 'Rome2Rio',            description: 'Find routes between any two places globally.',          url: 'https://rome2rio.com',            subcategory: 'Transport' },
      { name: 'Omio',                description: 'Train, bus and flight booking across Europe.',          url: 'https://omio.com',                subcategory: 'Transport' },
      { name: 'Trainline',           description: 'Train ticket booking across Europe.',                   url: 'https://trainline.com',           subcategory: 'Transport' },
      { name: 'FlixBus',             description: 'Affordable intercity bus travel in Europe and US.',     url: 'https://flixbus.com',             subcategory: 'Transport' },
      { name: 'BlaBlaCar',           description: 'Long-distance carpooling across Europe and beyond.',    url: 'https://blablacar.com',           subcategory: 'Transport' },
      { name: '12Go Asia',           description: 'Transportation booking across Southeast Asia.',         url: 'https://12go.asia',               subcategory: 'Transport' },
      { name: 'GetYourGuide',        description: 'Tours, activities and attraction tickets.',             url: 'https://getyourguide.com',        subcategory: 'Tours' },
      { name: 'Viator',              description: 'Tours and activities marketplace by TripAdvisor.',      url: 'https://viator.com',              subcategory: 'Tours' },
      { name: 'Klook',               description: 'Activities and attractions booking in Asia-Pacific.',   url: 'https://klook.com',               subcategory: 'Tours' },
      { name: 'Airbnb Experiences',  description: 'Unique local experiences hosted by locals.',            url: 'https://airbnb.com/experiences',  subcategory: 'Tours' },
      { name: 'Roadtrippers',        description: 'Road trip planner with route and stop suggestions.',    url: 'https://roadtrippers.com',        subcategory: 'Outdoors' },
      { name: 'AllTrails',           description: 'Hiking trails and outdoor adventure guides.',           url: 'https://alltrails.com',           subcategory: 'Outdoors' },
      { name: 'Komoot',              description: 'Route planning for cycling, hiking and running.',       url: 'https://komoot.com',              subcategory: 'Outdoors' },
      { name: 'WWOOF',               description: 'Worldwide opportunities on organic farms.',             url: 'https://wwoof.net',               subcategory: 'Outdoors' },
      { name: 'Nomad List',          description: 'Data-driven guide to cities for digital nomads.',       url: 'https://nomadlist.com',           subcategory: 'Nomad' },
      { name: 'Workaway',            description: 'Work exchange opportunities around the world.',         url: 'https://workaway.info',           subcategory: 'Nomad' },
      { name: 'Couchsurfing',        description: 'Free accommodation exchange with locals.',              url: 'https://couchsurfing.com',        subcategory: 'Accommodation' },
      { name: 'Hostelworld',         description: 'Hostel bookings worldwide with reviews.',               url: 'https://hostelworld.com',         subcategory: 'Accommodation' },
      { name: 'TrustedHousesitters', description: 'House and pet sitting for free accommodation.',         url: 'https://trustedhousesitters.com', subcategory: 'Accommodation' }
    ],

    // ───────────────────── FOOD (40) ─────────────────────
    food: [
      { name: 'Allrecipes',      description: "World's largest community recipe site.",              url: 'https://allrecipes.com',     subcategory: 'Recipes',       featured: true },
      { name: 'NYT Cooking',     description: 'Recipes from The New York Times.',                    url: 'https://cooking.nytimes.com', subcategory: 'Recipes' },
      { name: 'HelloFresh',      description: 'Meal kit delivery with step-by-step recipes.',       url: 'https://hellofresh.com',      subcategory: 'Meal Kits' },
      { name: 'Serious Eats',    description: 'Food science and thoroughly tested recipes.',        url: 'https://seriouseats.com',     subcategory: 'Recipes' },
      { name: 'Bon Appétit',     description: 'Recipes, cooking tips and food culture.',            url: 'https://bonappetit.com',      subcategory: 'Recipes' },
      { name: 'Food Network',    description: 'Recipes from Food Network chefs and shows.',         url: 'https://foodnetwork.com',     subcategory: 'Recipes' },
      { name: 'Epicurious',      description: 'Recipes, menus and cooking guides.',                 url: 'https://epicurious.com',      subcategory: 'Recipes' },
      { name: 'Tasty',           description: 'Video-first recipe platform by BuzzFeed.',           url: 'https://tasty.co',            subcategory: 'Recipes' },
      { name: 'Delish',          description: 'Fun recipes, cooking tips and food news.',           url: 'https://delish.com',          subcategory: 'Recipes' },
      { name: 'Simply Recipes',  description: 'Reliable home-cooking recipes.',                     url: 'https://simplyrecipes.com',   subcategory: 'Recipes' },
      { name: 'Food52',          description: 'Recipes, community and kitchen shop.',               url: 'https://food52.com',          subcategory: 'Recipes' },
      { name: 'BBC Good Food',   description: 'Recipes and cooking tips from BBC.',                 url: 'https://bbcgoodfood.com',     subcategory: 'Recipes' },
      { name: 'Taste of Home',   description: 'Home-style recipes from home cooks.',                url: 'https://tasteofhome.com',     subcategory: 'Recipes' },
      { name: 'RecipeTin Eats',  description: 'Reliable recipes with step-by-step photos.',         url: 'https://recipetineats.com',   subcategory: 'Recipes' },
      { name: 'Budget Bytes',    description: 'Budget-friendly recipes with cost breakdowns.',      url: 'https://budgetbytes.com',     subcategory: 'Recipes' },
      { name: 'Minimalist Baker', description: 'Simple recipes with 10 ingredients or less.',       url: 'https://minimalistbaker.com', subcategory: 'Recipes' },
      { name: 'Pinch of Yum',    description: 'Approachable recipes with beautiful photos.',        url: 'https://pinchofyum.com',      subcategory: 'Recipes' },
      { name: 'Smitten Kitchen', description: 'Home-cooking recipes from Deb Perelman.',            url: 'https://smittenkitchen.com',  subcategory: 'Recipes' },
      { name: 'Yummly',          description: 'Recipe discovery and meal planning app.',            url: 'https://yummly.com',          subcategory: 'Cooking Tools' },
      { name: 'Paprika',         description: 'Recipe manager that syncs across devices.',          url: 'https://paprikaapp.com',      subcategory: 'Cooking Tools' },
      { name: 'Whisk',           description: 'Save recipes and create shopping lists.',            url: 'https://whisk.com',           subcategory: 'Cooking Tools' },
      { name: 'Kitchen Stories', description: 'Recipe videos and cooking app.',                     url: 'https://kitchenstories.com',  subcategory: 'Cooking Tools' },
      { name: 'Skinnytaste',     description: 'Healthy, light recipes with calorie info.',          url: 'https://skinnytaste.com',     subcategory: 'Healthy Eating' },
      { name: 'EatingWell',      description: 'Healthy recipes and nutrition articles.',            url: 'https://eatingwell.com',      subcategory: 'Healthy Eating' },
      { name: 'Wholesome Yum',   description: 'Low-carb and keto recipes.',                         url: 'https://wholesomeyum.com',    subcategory: 'Healthy Eating' },
      { name: 'Blue Apron',      description: 'Meal kit delivery with chef-designed recipes.',      url: 'https://blueapron.com',       subcategory: 'Meal Kits' },
      { name: 'Home Chef',       description: 'Meal kits with customizable options.',               url: 'https://homechef.com',        subcategory: 'Meal Kits' },
      { name: 'Sunbasket',       description: 'Organic and healthy meal kit delivery.',             url: 'https://sunbasket.com',       subcategory: 'Meal Kits' },
      { name: 'Factor',          description: 'Fresh, ready-to-heat meal delivery.',                url: 'https://factor75.com',        subcategory: 'Delivery' },
      { name: 'CookUnity',       description: 'Chef-prepared meals delivered fresh.',               url: 'https://cookunity.com',       subcategory: 'Delivery' },
      { name: 'DoorDash',        description: 'Food delivery from local restaurants.',              url: 'https://doordash.com',        subcategory: 'Delivery' },
      { name: 'Uber Eats',       description: 'Food delivery from restaurants worldwide.',          url: 'https://ubereats.com',        subcategory: 'Delivery' },
      { name: 'Grubhub',         description: 'Food delivery and takeout ordering.',                url: 'https://grubhub.com',         subcategory: 'Delivery' },
      { name: 'Instacart',       description: 'Same-day grocery delivery from local stores.',       url: 'https://instacart.com',       subcategory: 'Groceries' },
      { name: 'Too Good To Go',  description: 'App that rescues surplus food from restaurants.',    url: 'https://toogoodtogo.com',     subcategory: 'Groceries' },
      { name: 'Imperfect Foods', description: 'Grocery delivery of imperfect produce.',             url: 'https://imperfectfoods.com',  subcategory: 'Groceries' },
      { name: 'Misfits Market',  description: 'Organic produce delivery at discounted prices.',     url: 'https://misfitsmarket.com',   subcategory: 'Groceries' },
      { name: 'Thrive Market',   description: 'Healthy groceries and supplements online.',          url: 'https://thrivemarket.com',    subcategory: 'Groceries' },
      { name: 'iHerb',           description: 'Vitamins, supplements and natural products.',        url: 'https://iherb.com',           subcategory: 'Supplements' },
      { name: 'Vitacost',        description: 'Discount vitamins, supplements and healthy foods.',  url: 'https://vitacost.com',        subcategory: 'Supplements' }
    ],

    // ───────────────────── MUSIC (40) ─────────────────────
    music: [
      { name: 'Spotify',          description: 'Music and podcast streaming with playlists.',            url: 'https://spotify.com',          subcategory: 'Streaming',    featured: true },
      { name: 'Bandcamp',         description: 'Direct-to-fan music marketplace supporting artists.',    url: 'https://bandcamp.com',         subcategory: 'Streaming' },
      { name: 'Genius',           description: 'Song lyrics with annotations and meanings.',             url: 'https://genius.com',           subcategory: 'Lyrics' },
      { name: 'Apple Music',      description: 'Music streaming with lossless and spatial audio.',       url: 'https://music.apple.com',      subcategory: 'Streaming' },
      { name: 'YouTube Music',    description: 'Music streaming with music videos and live sets.',       url: 'https://music.youtube.com',    subcategory: 'Streaming' },
      { name: 'SoundCloud',       description: 'Platform for independent artists and music discovery.',  url: 'https://soundcloud.com',       subcategory: 'Streaming' },
      { name: 'Deezer',           description: 'Music streaming with Flow personalized radio.',          url: 'https://deezer.com',           subcategory: 'Streaming' },
      { name: 'Tidal',            description: 'Hi-fi music streaming with high artist payouts.',        url: 'https://tidal.com',            subcategory: 'Streaming' },
      { name: 'Amazon Music',     description: 'Music streaming bundled with Prime.',                    url: 'https://music.amazon.com',     subcategory: 'Streaming' },
      { name: 'Audius',           description: 'Decentralized music streaming platform.',                url: 'https://audius.co',            subcategory: 'Streaming' },
      { name: 'Audiomack',        description: 'Free music streaming for emerging artists.',             url: 'https://audiomack.com',        subcategory: 'Streaming' },
      { name: 'Pandora',          description: 'Personalized radio and music streaming.',                url: 'https://pandora.com',          subcategory: 'Radio' },
      { name: 'Last.fm',          description: 'Music tracking and discovery service.',                  url: 'https://last.fm',              subcategory: 'Discovery' },
      { name: 'Mixcloud',         description: 'DJ mixes, radio shows and podcasts.',                    url: 'https://mixcloud.com',         subcategory: 'Discovery' },
      { name: '8tracks',          description: 'User-curated playlists by mood and theme.',              url: 'https://8tracks.com',          subcategory: 'Discovery' },
      { name: 'Songfacts',        description: 'Stories behind famous songs and artists.',               url: 'https://songfacts.com',        subcategory: 'Discovery' },
      { name: 'Discogs',          description: 'Comprehensive music database and marketplace.',          url: 'https://discogs.com',          subcategory: 'Discovery' },
      { name: 'MusicBrainz',      description: 'Open music encyclopedia and database.',                  url: 'https://musicbrainz.org',      subcategory: 'Discovery' },
      { name: 'WhoSampled',       description: 'Discover samples and cover songs.',                      url: 'https://whosampled.com',       subcategory: 'Discovery' },
      { name: 'AllMusic',         description: 'Music reviews, artist bios and recommendations.',        url: 'https://allmusic.com',         subcategory: 'Discovery' },
      { name: 'Pitchfork',        description: 'Music reviews and news with a critical voice.',          url: 'https://pitchfork.com',        subcategory: 'Discovery' },
      { name: 'Rolling Stone',    description: 'Music and pop culture news and reviews.',                url: 'https://rollingstone.com',     subcategory: 'Discovery' },
      { name: 'NME',              description: 'Music news and reviews from the UK.',                    url: 'https://nme.com',              subcategory: 'Discovery' },
      { name: 'Resident Advisor', description: 'Electronic music news, reviews and events.',             url: 'https://residentadvisor.net',  subcategory: 'Discovery' },
      { name: 'Musixmatch',       description: "World's largest lyrics catalog.",                        url: 'https://musixmatch.com',       subcategory: 'Lyrics' },
      { name: 'Splice',           description: 'Samples, presets and music production tools.',           url: 'https://splice.com',           subcategory: 'Production' },
      { name: 'BandLab',          description: 'Free music creation and collaboration platform.',        url: 'https://bandlab.com',          subcategory: 'Production' },
      { name: 'Soundtrap',        description: 'Online collaborative DAW by Spotify.',                   url: 'https://soundtrap.com',        subcategory: 'Production' },
      { name: 'GarageBand',       description: 'Free music creation app for Apple devices.',             url: 'https://apple.com/garageband', subcategory: 'Production' },
      { name: 'FL Studio',        description: 'Popular digital audio workstation for producers.',       url: 'https://image-line.com',       subcategory: 'Production' },
      { name: 'Ableton',          description: 'Music production software and hardware.',                url: 'https://ableton.com',          subcategory: 'Production' },
      { name: 'Native Instruments', description: 'Music production software and hardware.',              url: 'https://native-instruments.com', subcategory: 'Production' },
      { name: 'LANDR',            description: 'AI-powered music mastering and distribution.',           url: 'https://landr.com',            subcategory: 'Mastering' },
      { name: 'DistroKid',        description: 'Music distribution to all major streaming platforms.',   url: 'https://distrokid.com',        subcategory: 'Distribution' },
      { name: 'TuneCore',         description: 'Music distribution and publishing administration.',      url: 'https://tunecore.com',         subcategory: 'Distribution' },
      { name: 'CD Baby',          description: 'Music distribution and artist services.',                url: 'https://cdbaby.com',           subcategory: 'Distribution' },
      { name: 'Amuse',            description: 'Free music distribution with a mobile app.',             url: 'https://amuse.io',             subcategory: 'Distribution' },
      { name: 'Audacity',         description: 'Free open-source audio editor and recorder.',            url: 'https://audacityteam.org',     subcategory: 'Audio Tools' },
      { name: 'iZotope',          description: 'Audio processing plugins and repair tools.',             url: 'https://izotope.com',          subcategory: 'Audio Tools' },
      { name: 'Waves',            description: 'Professional audio plugins and mixing tools.',           url: 'https://waves.com',            subcategory: 'Audio Tools' }
    ],

    // ───────────────────── PHOTOGRAPHY (40) ─────────────────────
    photography: [
      { name: 'DaVinci Resolve',   description: 'Professional video editing and color grading.',       url: 'https://blackmagicdesign.com/products/davinciresolve', subcategory: 'Video Editing', featured: true },
      { name: 'OBS Studio',        description: 'Free open-source streaming and recording software.',   url: 'https://obsproject.com',         subcategory: 'Streaming' },
      { name: 'Lightroom',         description: "Adobe's cloud-based photo editing and organization.",  url: 'https://lightroom.adobe.com',    subcategory: 'Photo Editing' },
      { name: 'Instagram',         description: 'Photo and video sharing social network.',              url: 'https://instagram.com',          subcategory: 'Photography' },
      { name: 'Flickr',            description: 'Photo hosting and photography community.',             url: 'https://flickr.com',             subcategory: 'Photography' },
      { name: '500px',             description: 'Photography community for showcasing work.',           url: 'https://500px.com',              subcategory: 'Photography' },
      { name: 'VSCO',              description: 'Photo editing and creative community app.',            url: 'https://vsco.co',                subcategory: 'Photo Editing' },
      { name: 'Snapseed',          description: 'Free Google photo editor for mobile.',                 url: 'https://snapseed.online',        subcategory: 'Photo Editing' },
      { name: 'Polarr',            description: 'AI-powered photo editing tools.',                      url: 'https://polarr.co',              subcategory: 'Photo Editing' },
      { name: 'Pixlr',             description: 'Online photo editor with AI features.',                url: 'https://pixlr.com',              subcategory: 'Photo Editing' },
      { name: 'Fotor',             description: 'Online photo editor and collage maker.',               url: 'https://fotor.com',              subcategory: 'Photo Editing' },
      { name: 'BeFunky',           description: 'Online photo editor and collage maker.',               url: 'https://befunky.com',            subcategory: 'Photo Editing' },
      { name: 'Affinity Photo',    description: 'Professional photo editing software, one-time purchase.', url: 'https://affinity.serif.com/photo', subcategory: 'Photo Editing' },
      { name: 'CapCut',            description: 'Free video editor with templates and AI features.',    url: 'https://capcut.com',             subcategory: 'Video Editing' },
      { name: 'iMovie',            description: 'Free video editor for Apple devices.',                 url: 'https://apple.com/imovie',       subcategory: 'Video Editing' },
      { name: 'Adobe Premiere Pro', description: 'Industry-standard video editing software.',           url: 'https://adobe.com/premiere',     subcategory: 'Video Editing' },
      { name: 'Final Cut Pro',     description: 'Professional video editing for Mac.',                  url: 'https://apple.com/final-cut-pro', subcategory: 'Video Editing' },
      { name: 'Shotcut',           description: 'Free open-source video editor.',                       url: 'https://shotcut.org',            subcategory: 'Video Editing' },
      { name: 'OpenShot',          description: 'Free open-source video editor.',                       url: 'https://openshot.org',           subcategory: 'Video Editing' },
      { name: 'Kdenlive',          description: 'Free open-source video editor for Linux/Windows.',     url: 'https://kdenlive.org',           subcategory: 'Video Editing' },
      { name: 'Filmora',           description: 'Beginner-friendly video editing software.',            url: 'https://filmora.wondershare.com', subcategory: 'Video Editing' },
      { name: 'Descript',          description: 'Text-based audio and video editing.',                  url: 'https://descript.com',           subcategory: 'Video Editing' },
      { name: 'Kapwing',           description: 'Online video editor and creation platform.',           url: 'https://kapwing.com',            subcategory: 'Video Editing' },
      { name: 'Veed.io',           description: 'Online video editor with AI features.',                url: 'https://veed.io',                subcategory: 'Video Editing' },
      { name: 'Camtasia',          description: 'Screen recording and video editing tool.',             url: 'https://techsmith.com/camtasia', subcategory: 'Screen Recording' },
      { name: 'Screencastify',     description: 'Chrome extension for screen recording.',               url: 'https://screencastify.com',      subcategory: 'Screen Recording' },
      { name: 'InVideo',           description: 'AI video creation from text prompts.',                 url: 'https://invideo.io',             subcategory: 'AI Video' },
      { name: 'Pictory',           description: 'AI video creation from scripts or articles.',          url: 'https://pictory.ai',             subcategory: 'AI Video' },
      { name: 'Runway',            description: 'AI-powered creative video generation tools.',          url: 'https://runwayml.com',           subcategory: 'AI Video' },
      { name: 'Pika',              description: 'AI video generation from text and images.',            url: 'https://pika.art',               subcategory: 'AI Video' },
      { name: 'Coverr',            description: 'Free stock videos for commercial use.',                url: 'https://coverr.co',              subcategory: 'Stock Media' },
      { name: 'Mixkit',            description: 'Free stock video, music and templates.',               url: 'https://mixkit.co',              subcategory: 'Stock Media' },
      { name: 'Videvo',            description: 'Free and premium stock video footage.',                url: 'https://videvo.net',             subcategory: 'Stock Media' },
      { name: 'Artgrid',           description: 'High-quality stock footage subscription.',             url: 'https://artgrid.io',             subcategory: 'Stock Media' },
      { name: 'Storyblocks',       description: 'Unlimited stock video, audio and images.',             url: 'https://storyblocks.com',        subcategory: 'Stock Media' },
      { name: 'Envato Elements',   description: 'Unlimited downloads of creative assets.',              url: 'https://elements.envato.com',    subcategory: 'Stock Media' },
      { name: 'Motion Array',      description: 'Video templates, presets and stock assets.',           url: 'https://motionarray.com',        subcategory: 'Stock Media' },
      { name: 'Riverside',         description: 'Studio-quality podcast and video recording.',          url: 'https://riverside.fm',           subcategory: 'Podcasts' },
      { name: 'Podbean',           description: 'Podcast hosting and monetization platform.',           url: 'https://podbean.com',            subcategory: 'Podcasts' },
      { name: 'Anchor',            description: 'Free podcast hosting and distribution by Spotify.',    url: 'https://anchor.fm',              subcategory: 'Podcasts' }
    ],

    // ───────────────────── MARKETING (40) ─────────────────────
    marketing: [
      { name: 'Google Analytics',       description: 'Web analytics and user behavior insights.',          url: 'https://analytics.google.com',               subcategory: 'Analytics',     featured: true },
      { name: 'Ahrefs',                 description: 'SEO tools for backlinks, keywords and audits.',       url: 'https://ahrefs.com',                         subcategory: 'SEO' },
      { name: 'Mailchimp',              description: 'Email marketing platform with automation.',           url: 'https://mailchimp.com',                      subcategory: 'Email' },
      { name: 'Google Search Console',  description: 'Monitor and optimize site search performance.',      url: 'https://search.google.com/search-console',   subcategory: 'SEO' },
      { name: 'SEMrush',                description: 'All-in-one SEO and marketing toolkit.',               url: 'https://semrush.com',                        subcategory: 'SEO' },
      { name: 'Moz',                    description: 'SEO software and resources.',                         url: 'https://moz.com',                            subcategory: 'SEO' },
      { name: 'Majestic',               description: 'Backlink analysis and link intelligence.',            url: 'https://majestic.com',                       subcategory: 'SEO' },
      { name: 'Screaming Frog',         description: 'SEO crawler for technical site audits.',              url: 'https://screamingfrog.co.uk',                subcategory: 'SEO' },
      { name: 'Yoast',                  description: 'WordPress SEO plugin and content analysis.',          url: 'https://yoast.com',                          subcategory: 'SEO' },
      { name: 'Rank Math',              description: 'WordPress SEO plugin with advanced features.',        url: 'https://rankmath.com',                       subcategory: 'SEO' },
      { name: 'Ubersuggest',            description: 'Keyword research and SEO analysis tool.',             url: 'https://neilpatel.com/ubersuggest',          subcategory: 'SEO' },
      { name: 'AnswerThePublic',        description: 'Visualize search questions and keywords.',            url: 'https://answerthepublic.com',                subcategory: 'SEO' },
      { name: 'Google Keyword Planner', description: 'Keyword research and ad planning tool.',              url: 'https://ads.google.com/home/tools/keyword-planner', subcategory: 'SEO' },
      { name: 'Keyword Tool',           description: 'Keyword research across search and social.',          url: 'https://keywordtool.io',                     subcategory: 'SEO' },
      { name: 'ConvertKit',             description: 'Email marketing for creators and bloggers.',          url: 'https://convertkit.com',                     subcategory: 'Email' },
      { name: 'Klaviyo',                description: 'Email and SMS marketing for ecommerce.',              url: 'https://klaviyo.com',                        subcategory: 'Email' },
      { name: 'ActiveCampaign',         description: 'Email marketing, automation and CRM.',                url: 'https://activecampaign.com',                 subcategory: 'Email' },
      { name: 'HubSpot',                description: 'CRM, marketing, sales and service platform.',         url: 'https://hubspot.com',                        subcategory: 'CRM' },
      { name: 'Buffer',                 description: 'Social media scheduling and analytics.',              url: 'https://buffer.com',                         subcategory: 'Social Media' },
      { name: 'Hootsuite',              description: 'Social media management for brands.',                 url: 'https://hootsuite.com',                      subcategory: 'Social Media' },
      { name: 'Later',                  description: 'Visual social media planner and scheduler.',          url: 'https://later.com',                          subcategory: 'Social Media' },
      { name: 'Sprout Social',          description: 'Social media management and analytics.',              url: 'https://sproutsocial.com',                   subcategory: 'Social Media' },
      { name: 'SocialBee',              description: 'Social media scheduling with content categories.',    url: 'https://socialbee.io',                       subcategory: 'Social Media' },
      { name: 'Metricool',              description: 'Social media analytics and scheduling.',              url: 'https://metricool.com',                      subcategory: 'Social Media' },
      { name: 'AdCreative.ai',          description: 'AI-generated ad creatives and copy.',                 url: 'https://adcreative.ai',                      subcategory: 'Ads' },
      { name: 'Meta Business Suite',    description: 'Manage Facebook and Instagram ads and pages.',        url: 'https://business.facebook.com',              subcategory: 'Ads' },
      { name: 'Google Ads',             description: 'Search, display and YouTube advertising.',            url: 'https://ads.google.com',                     subcategory: 'Ads' },
      { name: 'Microsoft Ads',          description: 'Bing and Microsoft network advertising.',             url: 'https://ads.microsoft.com',                  subcategory: 'Ads' },
      { name: 'TikTok Ads',             description: 'TikTok advertising platform.',                        url: 'https://ads.tiktok.com',                     subcategory: 'Ads' },
      { name: 'LinkedIn Ads',           description: 'LinkedIn advertising for B2B marketers.',             url: 'https://business.linkedin.com/marketing-solutions', subcategory: 'Ads' },
      { name: 'Hotjar',                 description: 'Website heatmaps and user behavior analytics.',       url: 'https://hotjar.com',                         subcategory: 'Analytics' },
      { name: 'Crazy Egg',              description: 'Heatmaps and A/B testing tools.',                     url: 'https://crazyegg.com',                       subcategory: 'Analytics' },
      { name: 'Microsoft Clarity',      description: 'Free analytics and session recordings.',              url: 'https://clarity.microsoft.com',              subcategory: 'Analytics' },
      { name: 'Mixpanel',               description: 'Product analytics for user behavior.',                url: 'https://mixpanel.com',                       subcategory: 'Analytics' },
      { name: 'Amplitude',              description: 'Product analytics and experimentation.',              url: 'https://amplitude.com',                      subcategory: 'Analytics' },
      { name: 'Segment',                description: 'Customer data platform for analytics.',               url: 'https://segment.com',                        subcategory: 'Analytics' },
      { name: 'Typeform',               description: 'Beautiful forms and surveys.',                        url: 'https://typeform.com',                       subcategory: 'Landing Pages' },
      { name: 'SurveyMonkey',           description: 'Online surveys and feedback tools.',                  url: 'https://surveymonkey.com',                   subcategory: 'Landing Pages' },
      { name: 'Google Forms',           description: 'Free surveys and form builder.',                      url: 'https://forms.google.com',                   subcategory: 'Landing Pages' },
      { name: 'Unbounce',               description: 'Landing page builder with A/B testing.',              url: 'https://unbounce.com',                       subcategory: 'Landing Pages' }
    ],

    // ───────────────────── SCIENCE (40) ─────────────────────
    science: [
      { name: 'Google Scholar',     description: 'Free search across scholarly literature.',                url: 'https://scholar.google.com',       subcategory: 'Research',     featured: true },
      { name: 'Zotero',             description: 'Free reference manager and citation tool.',               url: 'https://zotero.org',               subcategory: 'Reference' },
      { name: 'Kaggle',             description: 'Data science competitions and datasets.',                 url: 'https://kaggle.com',               subcategory: 'Data Science' },
      { name: 'PubMed',             description: 'Biomedical literature database from NIH.',                url: 'https://pubmed.ncbi.nlm.nih.gov',  subcategory: 'Papers' },
      { name: 'arXiv',              description: 'Open-access preprints in physics, math and CS.',          url: 'https://arxiv.org',                subcategory: 'Papers' },
      { name: 'ResearchGate',       description: 'Social network for scientists and researchers.',          url: 'https://researchgate.net',         subcategory: 'Research' },
      { name: 'Academia.edu',       description: 'Platform for academics to share papers.',                 url: 'https://academia.edu',             subcategory: 'Research' },
      { name: 'JSTOR',              description: 'Digital library of academic journals and books.',         url: 'https://jstor.org',                subcategory: 'Journals' },
      { name: 'ScienceDirect',      description: "Elsevier's scientific journal database.",                  url: 'https://sciencedirect.com',        subcategory: 'Journals' },
      { name: 'SpringerLink',       description: 'Springer journals and books database.',                   url: 'https://link.springer.com',        subcategory: 'Journals' },
      { name: 'Wiley Online Library', description: 'Wiley academic journals and books.',                    url: 'https://onlinelibrary.wiley.com',  subcategory: 'Journals' },
      { name: 'Nature',             description: 'Leading scientific journal and news.',                    url: 'https://nature.com',               subcategory: 'Journals' },
      { name: 'Science',            description: 'Top scientific journal from AAAS.',                       url: 'https://science.org',              subcategory: 'Journals' },
      { name: 'Cell',               description: 'Leading journal for life sciences research.',             url: 'https://cell.com',                 subcategory: 'Journals' },
      { name: 'IEEE Xplore',        description: 'Engineering and technology research database.',           url: 'https://ieeexplore.ieee.org',      subcategory: 'Journals' },
      { name: 'ACM Digital Library', description: 'Computing research papers and journals.',                url: 'https://dl.acm.org',               subcategory: 'Journals' },
      { name: 'SCImago',            description: 'Journal and country scientific rankings.',                url: 'https://scimagojr.com',            subcategory: 'Journals' },
      { name: 'SSRN',               description: 'Social science research network preprints.',              url: 'https://ssrn.com',                 subcategory: 'Papers' },
      { name: 'PhilPapers',         description: 'Philosophy research database.',                           url: 'https://philpapers.org',           subcategory: 'Papers' },
      { name: 'Semantic Scholar',   description: 'AI-powered academic search engine.',                      url: 'https://semanticscholar.org',      subcategory: 'Research' },
      { name: 'Connected Papers',   description: 'Visual graphs of related papers.',                        url: 'https://connectedpapers.com',      subcategory: 'Research' },
      { name: 'Mendeley',           description: 'Reference manager and academic social network.',          url: 'https://mendeley.com',             subcategory: 'Reference' },
      { name: 'EndNote',            description: 'Reference management software by Clarivate.',             url: 'https://endnote.com',              subcategory: 'Reference' },
      { name: 'Paperpile',          description: 'Modern reference manager for Google Docs.',               url: 'https://paperpile.com',            subcategory: 'Reference' },
      { name: 'ORCID',              description: 'Persistent digital ID for researchers.',                  url: 'https://orcid.org',                subcategory: 'Research' },
      { name: 'Dimensions',         description: 'Research analytics and funding data.',                    url: 'https://app.dimensions.ai',        subcategory: 'Research' },
      { name: 'Retraction Watch',   description: 'Tracking retractions in scientific literature.',          url: 'https://retractionwatch.com',      subcategory: 'Research' },
      { name: 'PubPeer',            description: 'Post-publication peer review platform.',                  url: 'https://pubpeer.com',              subcategory: 'Research' },
      { name: 'bioRxiv',            description: 'Preprint server for biology.',                            url: 'https://biorxiv.org',              subcategory: 'Papers' },
      { name: 'medRxiv',            description: 'Preprint server for health sciences.',                    url: 'https://medrxiv.org',              subcategory: 'Papers' },
      { name: 'ChemRxiv',           description: 'Preprint server for chemistry.',                          url: 'https://chemrxiv.org',             subcategory: 'Papers' },
      { name: 'OSF',                description: 'Open Science Framework for research collaboration.',      url: 'https://osf.io',                   subcategory: 'Open Access' },
      { name: 'Figshare',           description: 'Research data repository and sharing.',                   url: 'https://figshare.com',             subcategory: 'Open Access' },
      { name: 'Zenodo',             description: 'Open research data repository by CERN.',                  url: 'https://zenodo.org',               subcategory: 'Open Access' },
      { name: 'Dryad',              description: 'Open data repository for scientific research.',           url: 'https://datadryad.org',            subcategory: 'Open Access' },
      { name: 'DOAJ',               description: 'Directory of open access journals.',                      url: 'https://doaj.org',                 subcategory: 'Open Access' },
      { name: 'Wolfram Alpha',      description: 'Computational knowledge engine for answers.',             url: 'https://wolframalpha.com',         subcategory: 'Math' },
      { name: 'Desmos',             description: 'Free online graphing calculator.',                        url: 'https://desmos.com',               subcategory: 'Math' },
      { name: 'GeoGebra',           description: 'Free math tools for graphing and geometry.',              url: 'https://geogebra.org',             subcategory: 'Math' },
      { name: 'PhET',               description: 'Free interactive science and math simulations.',          url: 'https://phet.colorado.edu',        subcategory: 'Simulations' }
    ],

    // ───────────────────── BOOKS (40) ─────────────────────
    books: [
      { name: 'Goodreads',           description: 'Book tracking, reviews and reading challenges.',         url: 'https://goodreads.com',         subcategory: 'Communities',  featured: true },
      { name: 'Project Gutenberg',   description: 'Free classic eBooks in the public domain.',              url: 'https://gutenberg.org',         subcategory: 'eBooks' },
      { name: 'Audible',             description: "Amazon's audiobook and podcast platform.",                 url: 'https://audible.com',           subcategory: 'Audiobooks' },
      { name: 'StoryGraph',          description: 'Book tracking with mood and pace insights.',             url: 'https://thestorygraph.com',     subcategory: 'Communities' },
      { name: 'LibraryThing',        description: 'Catalog your books and connect with readers.',           url: 'https://librarything.com',      subcategory: 'Communities' },
      { name: 'Literal',             description: 'Social platform for book lovers.',                       url: 'https://literal.club',          subcategory: 'Communities' },
      { name: 'Bookwyrm',            description: 'Federated social network for book tracking.',            url: 'https://joinbookwyrm.com',      subcategory: 'Communities' },
      { name: 'Book Riot',           description: 'Book news, reviews and recommendations.',                url: 'https://bookriot.com',          subcategory: 'Communities' },
      { name: 'Literary Hub',        description: 'Literary news, essays and criticism.',                   url: 'https://lithub.com',            subcategory: 'Communities' },
      { name: 'The Millions',        description: 'Online magazine about books and culture.',               url: 'https://themillions.com',       subcategory: 'Communities' },
      { name: 'Internet Archive',    description: 'Digital library of books, films and music.',             url: 'https://archive.org',           subcategory: 'eBooks' },
      { name: 'Open Library',        description: 'Open book data and lending library.',                    url: 'https://openlibrary.org',       subcategory: 'eBooks' },
      { name: 'Standard Ebooks',     description: 'Beautifully formatted free public domain eBooks.',       url: 'https://standardebooks.org',    subcategory: 'eBooks' },
      { name: 'ManyBooks',           description: 'Free and discounted eBooks.',                            url: 'https://manybooks.net',         subcategory: 'eBooks' },
      { name: 'Scribd',              description: 'Subscription eBooks, audiobooks and documents.',         url: 'https://scribd.com',            subcategory: 'eBooks' },
      { name: 'Kindle',              description: "Amazon's eBook store and reading app.",                   url: 'https://amazon.com/kindle',     subcategory: 'eBooks' },
      { name: 'Kobo',                description: 'eBooks and eReaders from Rakuten.',                      url: 'https://kobo.com',              subcategory: 'eBooks' },
      { name: 'Google Play Books',   description: 'eBooks and audiobooks from Google.',                     url: 'https://play.google.com/store/books', subcategory: 'eBooks' },
      { name: 'Apple Books',         description: 'eBooks and audiobooks for Apple devices.',               url: 'https://apple.com/apple-books', subcategory: 'eBooks' },
      { name: 'LibriVox',            description: 'Free public domain audiobooks.',                         url: 'https://librivox.org',          subcategory: 'Audiobooks' },
      { name: 'Blinkist',            description: 'Book summaries in 15 minutes.',                          url: 'https://blinkist.com',          subcategory: 'Summaries' },
      { name: 'Shortform',           description: 'In-depth book summaries and analysis.',                  url: 'https://shortform.com',         subcategory: 'Summaries' },
      { name: 'Wattpad',             description: 'Community for reading and writing stories.',             url: 'https://wattpad.com',           subcategory: 'Writing' },
      { name: 'Royal Road',          description: 'Web serials and fiction by independent authors.',        url: 'https://royalroad.com',         subcategory: 'Writing' },
      { name: 'Archive of Our Own',  description: 'Fanfiction archive and community.',                      url: 'https://archiveofourown.org',   subcategory: 'Writing' },
      { name: 'FanFiction.net',      description: 'Largest fanfiction archive.',                            url: 'https://fanfiction.net',        subcategory: 'Writing' },
      { name: 'Medium',              description: 'Publishing platform for writers and readers.',           url: 'https://medium.com',            subcategory: 'Writing' },
      { name: 'NaNoWriMo',           description: 'National Novel Writing Month challenge.',                url: 'https://nanowrimo.org',         subcategory: 'Writing' },
      { name: 'Poets & Writers',     description: 'Resources for creative writers.',                        url: 'https://pw.org',                subcategory: 'Writing' },
      { name: 'Poetry Foundation',   description: 'Poetry archive, magazine and resources.',                url: 'https://poetryfoundation.org',  subcategory: 'Poetry' },
      { name: 'Poetry.com',          description: 'Poetry community and contests.',                         url: 'https://poetry.com',            subcategory: 'Poetry' },
      { name: 'AllPoetry',           description: 'Poetry sharing and critique community.',                 url: 'https://allpoetry.com',         subcategory: 'Poetry' },
      { name: 'LitCharts',           description: 'Literature guides and analysis.',                        url: 'https://litcharts.com',         subcategory: 'Study Guides' },
      { name: 'SparkNotes',          description: 'Study guides for literature and subjects.',              url: 'https://sparknotes.com',        subcategory: 'Study Guides' },
      { name: 'CliffsNotes',         description: 'Study guides and literature summaries.',                 url: 'https://cliffsnotes.com',       subcategory: 'Study Guides' },
      { name: 'Shmoop',              description: 'Study guides and test prep.',                            url: 'https://shmoop.com',            subcategory: 'Study Guides' },
      { name: 'Substack',            description: 'Newsletter publishing platform for writers.',            url: 'https://substack.com',          subcategory: 'Publishing' },
      { name: 'Ghost',               description: 'Open-source publishing platform for creators.',          url: 'https://ghost.org',             subcategory: 'Publishing' },
      { name: 'Reedsy',              description: 'Publishing services and writing community.',             url: 'https://reedsy.com',            subcategory: 'Publishing' },
      { name: 'Duotrope',            description: 'Submission tracker for writers.',                        url: 'https://duotrope.com',          subcategory: 'Publishing' }
    ],

    // ───────────────────── GAMING (40) ─────────────────────
    gaming: [
      { name: 'Steam',             description: "Valve's game store and community platform.",           url: 'https://store.steampowered.com', subcategory: 'Stores',      featured: true },
      { name: 'Twitch',            description: 'Live streaming platform for gamers.',                    url: 'https://twitch.tv',              subcategory: 'Streaming' },
      { name: 'IGN',               description: 'Gaming news, reviews and videos.',                       url: 'https://ign.com',                subcategory: 'News' },
      { name: 'Epic Games Store',  description: 'Game store with weekly free games.',                     url: 'https://epicgames.com',          subcategory: 'Stores' },
      { name: 'GOG',               description: 'DRM-free game store with classic titles.',               url: 'https://gog.com',                subcategory: 'Stores' },
      { name: 'itch.io',           description: 'Indie game marketplace and community.',                  url: 'https://itch.io',                subcategory: 'Stores' },
      { name: 'Humble Bundle',     description: 'Game bundles with charity donations.',                   url: 'https://humblebundle.com',       subcategory: 'Stores' },
      { name: 'Fanatical',         description: 'Discounted game keys and bundles.',                      url: 'https://fanatical.com',          subcategory: 'Stores' },
      { name: 'Green Man Gaming',  description: 'Game keys and deals.',                                   url: 'https://greenmangaming.com',     subcategory: 'Stores' },
      { name: 'PlayStation Store', description: 'PS4 and PS5 games and add-ons.',                         url: 'https://store.playstation.com',  subcategory: 'Stores' },
      { name: 'Xbox Store',        description: 'Xbox and PC games and Game Pass.',                       url: 'https://xbox.com',               subcategory: 'Stores' },
      { name: 'Nintendo eShop',    description: 'Switch games and Nintendo digital store.',               url: 'https://nintendo.com',           subcategory: 'Stores' },
      { name: 'YouTube Gaming',    description: 'Gaming videos and live streams on YouTube.',             url: 'https://youtube.com/gaming',     subcategory: 'Streaming' },
      { name: 'Kick',              description: 'Streaming platform for gamers and creators.',            url: 'https://kick.com',               subcategory: 'Streaming' },
      { name: 'Trovo',             description: 'Live streaming platform for games.',                     url: 'https://trovo.live',             subcategory: 'Streaming' },
      { name: 'GameSpot',          description: 'Gaming news and reviews.',                               url: 'https://gamespot.com',           subcategory: 'News' },
      { name: 'Polygon',           description: 'Gaming news, reviews and culture.',                      url: 'https://polygon.com',            subcategory: 'News' },
      { name: 'Kotaku',            description: 'Gaming news and commentary.',                            url: 'https://kotaku.com',             subcategory: 'News' },
      { name: 'PC Gamer',          description: 'PC gaming news and reviews.',                            url: 'https://pcgamer.com',            subcategory: 'News' },
      { name: 'Eurogamer',         description: 'European gaming news and reviews.',                      url: 'https://eurogamer.net',          subcategory: 'News' },
      { name: 'Rock Paper Shotgun', description: 'PC gaming news and reviews.',                           url: 'https://rockpapershotgun.com',   subcategory: 'News' },
      { name: 'Destructoid',       description: 'Gaming news, reviews and community.',                    url: 'https://destructoid.com',        subcategory: 'News' },
      { name: 'GamesRadar',        description: 'Gaming news, reviews and guides.',                       url: 'https://gamesradar.com',         subcategory: 'News' },
      { name: 'Metacritic',        description: 'Game and media review aggregator.',                      url: 'https://metacritic.com',         subcategory: 'Reviews' },
      { name: 'OpenCritic',        description: 'Game review aggregation without score inflation.',       url: 'https://opencritic.com',         subcategory: 'Reviews' },
      { name: 'Nexus Mods',        description: 'Large modding community for games.',                     url: 'https://nexusmods.com',          subcategory: 'Mods' },
      { name: 'Mod DB',            description: 'Mod database for PC games.',                             url: 'https://moddb.com',              subcategory: 'Mods' },
      { name: 'CurseForge',        description: 'Mods for Minecraft, WoW and more.',                      url: 'https://curseforge.com',         subcategory: 'Mods' },
      { name: 'Speedrun.com',      description: 'Speedrunning leaderboards and community.',               url: 'https://speedrun.com',           subcategory: 'Esports' },
      { name: 'Liquipedia',        description: 'Esports wiki for tournaments and teams.',                url: 'https://liquipedia.net',         subcategory: 'Esports' },
      { name: 'HLTV',              description: 'Counter-Strike esports news and stats.',                 url: 'https://hltv.org',               subcategory: 'Esports' },
      { name: 'Dot Esports',       description: 'Esports news, analysis and guides.',                     url: 'https://dotesports.com',         subcategory: 'Esports' },
      { name: 'Esports Earnings',  description: 'Prize money tracking for esports players.',              url: 'https://esportsearnings.com',    subcategory: 'Esports' },
      { name: 'HowLongToBeat',     description: 'Community-sourced game completion times.',               url: 'https://howlongtobeat.com',      subcategory: 'Stats' },
      { name: 'PCGamingWiki',      description: 'PC game fixes, tweaks and compatibility.',               url: 'https://pcgamingwiki.com',       subcategory: 'Stats' },
      { name: 'OP.GG',             description: 'League of Legends stats and builds.',                    url: 'https://op.gg',                  subcategory: 'Stats' },
      { name: 'U.GG',              description: 'League of Legends builds and tier lists.',               url: 'https://u.gg',                   subcategory: 'Stats' },
      { name: 'Tracker.gg',        description: 'Game stats for Valorant, Apex and more.',                url: 'https://tracker.gg',             subcategory: 'Stats' },
      { name: 'Guilded',           description: 'Gaming chat and community platform.',                    url: 'https://guilded.gg',             subcategory: 'Communities' },
      { name: 'Reddit r/gaming',   description: 'Gaming discussion community on Reddit.',                 url: 'https://reddit.com/r/gaming',    subcategory: 'Communities' }
    ],

    // ───────────────────── LANGUAGE (40) ─────────────────────
    language: [
      { name: 'Duolingo',          description: 'Gamified language learning app with 40+ languages.',      url: 'https://duolingo.com',          subcategory: 'Apps',          featured: true },
      { name: 'italki',            description: '1-on-1 language lessons with native teachers.',           url: 'https://italki.com',            subcategory: 'Tutoring' },
      { name: 'Anki',              description: 'Spaced repetition flashcard system.',                     url: 'https://apps.ankiweb.net',      subcategory: 'Apps' },
      { name: 'Babbel',            description: 'Language courses focused on conversation.',               url: 'https://babbel.com',            subcategory: 'Courses' },
      { name: 'Rosetta Stone',     description: 'Immersion-based language learning software.',             url: 'https://rosettastone.com',      subcategory: 'Courses' },
      { name: 'Busuu',             description: 'Language learning with community feedback.',              url: 'https://busuu.com',             subcategory: 'Apps' },
      { name: 'Memrise',           description: 'Language learning with native speaker videos.',           url: 'https://memrise.com',           subcategory: 'Apps' },
      { name: 'Pimsleur',          description: 'Audio-based language courses.',                           url: 'https://pimsleur.com',          subcategory: 'Courses' },
      { name: 'FluentU',           description: 'Learn languages with real-world videos.',                 url: 'https://fluentu.com',           subcategory: 'Courses' },
      { name: 'LingQ',             description: 'Learn languages by reading and listening.',               url: 'https://lingq.com',             subcategory: 'Apps' },
      { name: 'Clozemaster',       description: 'Vocabulary learning through context.',                    url: 'https://clozemaster.com',       subcategory: 'Apps' },
      { name: 'Quizlet',           description: 'Flashcards and study tools for students.',                url: 'https://quizlet.com',           subcategory: 'Apps' },
      { name: 'Brainscape',        description: 'Smart flashcards with spaced repetition.',                url: 'https://brainscape.com',        subcategory: 'Apps' },
      { name: 'Lingoda',           description: 'Online language classes with native teachers.',          url: 'https://lingoda.com',           subcategory: 'Courses' },
      { name: 'HelloTalk',         description: 'Language exchange with native speakers.',                 url: 'https://hellotalk.com',         subcategory: 'Exchange' },
      { name: 'Tandem',            description: 'Language exchange app for real conversations.',          url: 'https://tandem.net',            subcategory: 'Exchange' },
      { name: 'Speaky',            description: 'Language exchange community.',                            url: 'https://speaky.com',            subcategory: 'Exchange' },
      { name: 'Preply',            description: 'Online language tutoring marketplace.',                   url: 'https://preply.com',            subcategory: 'Tutoring' },
      { name: 'Cambly',            description: 'English conversation practice with native speakers.',     url: 'https://cambly.com',            subcategory: 'Tutoring' },
      { name: 'Verbling',          description: 'Online language lessons with expert teachers.',           url: 'https://verbling.com',          subcategory: 'Tutoring' },
      { name: 'Open Culture',      description: 'Free cultural and educational media, including languages.', url: 'https://openculture.com',      subcategory: 'Free Lessons' },
      { name: 'BBC Languages',     description: 'Free language learning resources from BBC.',              url: 'https://bbc.co.uk/languages',   subcategory: 'Free Lessons' },
      { name: 'Language Transfer', description: 'Free language courses using the thinking method.',        url: 'https://languagetransfer.org',  subcategory: 'Free Lessons' },
      { name: 'FSI Language Courses', description: 'Free U.S. government language courses.',               url: 'https://fsi-languages.yojik.eu', subcategory: 'Free Lessons' },
      { name: 'French Together',   description: 'French learning resources and tips.',                     url: 'https://frenchtogether.com',    subcategory: 'Free Lessons' },
      { name: 'Kanji Study',       description: 'Japanese kanji learning app.',                            url: 'https://kanjistudy.com',        subcategory: 'Apps' },
      { name: 'LingoDeer',         description: 'Language learning for Asian languages.',                  url: 'https://lingodeer.com',         subcategory: 'Apps' },
      { name: 'Lingvist',          description: 'AI-powered language learning focused on vocabulary.',     url: 'https://lingvist.com',          subcategory: 'Apps' },
      { name: 'Forvo',             description: 'Pronunciation dictionary with native recordings.',        url: 'https://forvo.com',             subcategory: 'Pronunciation' },
      { name: 'YouGlish',          description: 'Hear words pronounced in real YouTube videos.',           url: 'https://youglish.com',          subcategory: 'Pronunciation' },
      { name: 'Reverso',           description: 'Translation in context with examples.',                   url: 'https://context.reverso.net',   subcategory: 'Translation' },
      { name: 'Linguee',           description: 'Bilingual dictionary with real-world examples.',          url: 'https://linguee.com',           subcategory: 'Translation' },
      { name: 'DeepL',             description: 'AI-powered translation with high accuracy.',              url: 'https://deepl.com',             subcategory: 'Translation' },
      { name: 'Google Translate',  description: 'Free translation across 100+ languages.',                 url: 'https://translate.google.com',  subcategory: 'Translation' },
      { name: 'WordReference',     description: 'Online bilingual dictionaries and forums.',               url: 'https://wordreference.com',     subcategory: 'Dictionaries' },
      { name: 'Wiktionary',        description: 'Free multilingual dictionary.',                            url: 'https://wiktionary.org',        subcategory: 'Dictionaries' },
      { name: 'Merriam-Webster',   description: 'English dictionary and thesaurus.',                       url: 'https://merriam-webster.com',   subcategory: 'Dictionaries' },
      { name: 'Cambridge Dictionary', description: 'English dictionary with learner support.',             url: 'https://dictionary.cambridge.org', subcategory: 'Dictionaries' },
      { name: 'Collins Dictionary', description: 'Online dictionary and thesaurus.',                       url: 'https://collinsdictionary.com', subcategory: 'Dictionaries' },
      { name: 'SpanishDict',       description: 'Spanish-English dictionary and grammar.',                 url: 'https://spanishdict.com',       subcategory: 'Dictionaries' }
    ]
  };

  // ==========================================================
  // 3) REGISTER — push into window.YELVO (the ONLY correct way)
  // ==========================================================
  const existingCatIds = new Set(yelvo.categories.map(c => c.id));
  let addedCats = 0, skippedCats = 0;

  NEW_CATEGORIES.forEach(cat => {
    if (existingCatIds.has(cat.id)) { skippedCats++; return; }
    yelvo.categories.push(cat);
    existingCatIds.add(cat.id);
    addedCats++;
  });

  const existingUrls = new Set(yelvo.websites.map(w => String(w.url || '').toLowerCase()));
  let addedSites = 0, skippedSites = 0;
  const perCategory = {};

  Object.keys(SITES).forEach(catId => {
    if (!existingCatIds.has(catId)) return;
    perCategory[catId] = 0;

    SITES[catId].forEach(site => {
      const url = site.url.startsWith('http') ? site.url : `https://${site.url}`;
      const key = url.toLowerCase();
      if (existingUrls.has(key)) { skippedSites++; return; }

      yelvo.websites.push({
        name: site.name,
        description: site.description,
        url: url,
        category: catId,
        subcategory: site.subcategory,
        tags: [catId, site.subcategory.toLowerCase().replace(/[^a-z0-9]+/g, '-')],
        featured: !!site.featured
      });

      existingUrls.add(key);
      addedSites++;
      perCategory[catId]++;
    });
  });

  // ==========================================================
  // 4) CONSOLE REPORT
  // ==========================================================
  console.group('[Yelvo data-more2] Load complete');
  console.log(`✅ Categories: +${addedCats} new (${skippedCats} skipped as duplicates)`);
  console.log(`✅ Websites:   +${addedSites} new (${skippedSites} skipped as duplicates)`);
  console.table(perCategory);
  console.log(`📊 Final totals → ${yelvo.categories.length} categories, ${yelvo.websites.length} websites`);
  console.groupEnd();

})();