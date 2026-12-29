import type {
  Article,
  Education,
  ProfessionalExperience,
  Project,
} from "./content";

type ProjectTranslation = Pick<
  Project,
  | "title"
  | "shortDescription"
  | "description"
  | "problemSolved"
  | "solution"
  | "technicalChallenges"
  | "learnings"
>;

export const projectsEnglish: Record<string, ProjectTranslation> = {
  "proj-001": {
    title: "Attendance Automation Platform",
    shortDescription:
      "REST API for recording student attendance through QR code scanning.",
    description:
      "A real-time data processing platform built with Node.js, Prisma and PostgreSQL as my undergraduate final project.",
    problemSolved:
      "Class attendance was recorded manually on paper, an inefficient and error-prone process.",
    solution:
      "An MVC architecture with RESTful endpoints, data validation and JWT authentication for the complete attendance workflow.",
    technicalChallenges: [
      "Implement secure JWT-based access control.",
      "Model students, classes, subjects and attendance with Prisma and PostgreSQL.",
      "Build a structured REST API with validation and error handling.",
      "Integrate QR code scanning for quick, reliable attendance records.",
    ],
    learnings: [
      "Designing REST APIs with MVC practices.",
      "Relational database modelling with Prisma and PostgreSQL.",
      "JWT authentication and authorization.",
      "Endpoint documentation and testing with Swagger/OpenAPI.",
    ],
  },
  "proj-002": {
    title: "Exchange Rate Monitor",
    shortDescription:
      "A scheduled bot that checks exchange rate APIs and sends alerts.",
    description:
      "A Python bot hosted on Vercel that queries currency exchange rates once a day and sends email alerts when values fall below a configured threshold.",
    problemSolved:
      "Monitor exchange rate changes and receive notifications when predefined limits are reached.",
    solution:
      "Automated daily API queries and email notifications based on configurable thresholds.",
    technicalChallenges: [
      "Query multiple exchange rate APIs and consolidate results.",
      "Schedule daily tasks.",
      "Configure email delivery for personalized alerts.",
    ],
    learnings: [
      "External API integration and data handling.",
      "Automating recurring tasks with cron jobs.",
      "Configuring email notification services.",
    ],
  },
  "proj-003": {
    title: "Discord Bot",
    shortDescription:
      "A support team information bot with AI integration through n8n.",
    description:
      "A JavaScript bot to assist a company support team by organizing information and making it available through commands and AI-assisted responses integrated with n8n.",
    problemSolved:
      "Support staff needed fast access to day-to-day information without searching through multiple sources.",
    solution:
      "Centralized information through predefined and personalized bot interactions, with selected requests routed to an AI workflow in n8n.",
    technicalChallenges: [
      "Integrate the Discord API to receive and respond to commands.",
      "Manage bot state and relevant information.",
      "Connect n8n workflows to process commands and provide assisted responses.",
    ],
    learnings: [
      "Third-party API integrations.",
      "Workflow automation with n8n.",
      "Interactive bot development.",
    ],
  },
  "proj-004": {
    title: "Class Arena",
    shortDescription:
      "An offline web application for classroom team competitions.",
    description:
      "A locally operated educational web application for organizing teams, quiz rounds and special cards during classroom competitions.",
    problemSolved:
      "Organizing and tracking competitive learning activities manually was difficult in the classroom.",
    solution:
      "A management system for teams, questions and the game flow, designed for classroom use.",
    technicalChallenges: [
      "Import JSON and XLSX files into a local IndexedDB database.",
      "Support completely local operation without an internet connection.",
      "Implement special activity mechanics to improve interaction.",
    ],
    learnings: [
      "Offline-first architecture and IndexedDB.",
      "Validating locally stored information.",
      "Error handling and user feedback.",
    ],
  },
  "marcelandia-digital": {
    title: "Marcelândia Digital",
    shortDescription:
      "An interactive 3D virtual city connecting local businesses, public services and visitors.",
    description:
      "A digital presence platform for Marcelândia, Mato Grosso, designed as a three-dimensional virtual city. The initiative brings local businesses and public services together in an explorable environment, with access to information, websites and contact channels. The city is an illustrative map, not a geographical representation.",
    problemSolved:
      "Make local businesses and services easier to discover through an integrated digital showcase that supports local commerce and expands opportunities for an online presence.",
    solution:
      "An interactive 3D city with business buildings, a searchable directory, sector filters, day and night modes, an exploration journey, advertising spaces and links to customer service channels.",
    technicalChallenges: [
      "Organize the city, plots and building interactions in an extensible way.",
      "Adapt three-dimensional navigation to mobile and desktop devices.",
      "Connect business and public service information to elements of the city.",
      "Balance an immersive experience with accessibility and performance.",
    ],
    learnings: [
      "Turn a local innovation concept into an explorable digital experience.",
      "Combine computer graphics, information organization and user experience.",
      "Structure a platform that can grow with new businesses and services.",
    ],
  },
  orcontec: {
    title: "Orcontec",
    shortDescription:
      "Institutional redesign with corporate identity, interactive 3D and SEO-focused architecture.",
    description:
      "A refreshed digital presence for a family-run accounting firm in Marcelândia, Mato Grosso, combining a contemporary corporate visual language with institutional content and interactive 3D elements.",
    problemSolved:
      "Modernize the digital experience while preserving brand recognition, improving access to information and clarifying contact options.",
    solution:
      "A responsive institutional website with service navigation, educational content, map and WhatsApp integration, interactive 3D branding and award presentations.",
    technicalChallenges: [
      "Preserve the original visual identity.",
      "Coordinate 3D interaction and scrolling with accessible alternatives.",
      "Organize content and improve indexing and accessibility.",
      "Automate deployment and metadata with GitHub Actions.",
    ],
    learnings: [
      "Balance visual experience, accessibility and performance.",
      "Lead redesign decisions with business needs.",
      "Evaluate websites through measurable outcomes, not just aesthetics.",
    ],
  },
  serigraff: {
    title: "Serigraff",
    shortDescription:
      "A landing page for customized uniforms, with a visual catalogue and shirt simulator.",
    description:
      "An institutional digital experience for a screen-printing and knitwear company. The site showcases uniform ranges, completed work and a simulator for exploring options before requesting a quote.",
    problemSolved:
      "Present custom products more clearly and make the journey from product discovery to a quotation more intuitive.",
    solution:
      "A responsive landing page featuring a 3D shirt, product navigation, a project gallery, an interactive simulator and WhatsApp as the main contact channel.",
    technicalChallenges: [
      "Make three-dimensional elements realistic while keeping the interface responsive.",
      "Guide customization with understandable controls.",
      "Organize product ranges and images for easy browsing.",
    ],
    learnings: [
      "Use interactive features to present physical products.",
      "Design a visual flow around customer decisions.",
      "Treat mobile experience as a central requirement.",
    ],
  },
  decorcolors: {
    title: "DecorColors",
    shortDescription:
      "A visual experience for paint and coatings, featuring a colour catalogue and paint simulator.",
    description:
      "An institutional website for Decor Colors Marcelândia. The experience presents colours and finishes, including a simulator for testing shades on a sample room or a visitor-selected image.",
    problemSolved:
      "Help customers understand colour and coating possibilities before contacting the store.",
    solution:
      "A searchable colour catalogue, 3D interactions and a paint simulator with colour previews, local image selection and a note that displayed colours are approximate.",
    technicalChallenges: [
      "Combine immersive visuals with navigation and scrolling.",
      "Organize colour and product ranges.",
      "Build an intuitive and responsive simulation experience.",
    ],
    learnings: [
      "Translate physical product characteristics into digital interactions.",
      "Connect an institutional website with real customer needs.",
      "Automate deployment and SEO maintenance.",
    ],
  },
  "doce-sabor": {
    title: "Doce Sabor",
    shortDescription:
      "A landing page for an artisan confectionery, with an interactive catalogue, order basket and WhatsApp quotations.",
    description:
      "A digital experience for Doce Sabor, an artisan confectionery in Marcelândia, Mato Grosso. The landing page showcases fine sweets, cakes and desserts, lets visitors browse products by category and collects their selections in a basket for requesting a quote.",
    problemSolved:
      "Organize the product showcase and simplify customized order enquiries while respecting the requirements of artisan production.",
    solution:
      "A responsive website with a 3D composition, searchable catalogue, dietary restriction filters, product customization and an order basket that generates a WhatsApp enquiry without online payment.",
    technicalChallenges: [
      "Structure the catalogue by product categories and characteristics.",
      "Apply minimum quantities and quantity increments to made-to-order sweets.",
      "Manage basket selections and generate quotation messages.",
      "Balance imagery, three-dimensional interaction, accessibility and performance.",
    ],
    learnings: [
      "Translate business rules into interface controls and validations.",
      "Organize customized catalogues to support customer decisions.",
      "Optimize a visual and functional experience using Google PageSpeed Insights metrics.",
    ],
  },
  minhadoc: {
    title: "MinhaDoc",
    shortDescription:
      "An educational platform for guiding and organizing interdisciplinary project documentation.",
    description:
      "A project focused on academic documentation in the Systems Analysis and Development programme. It helps students understand section requirements and follow their project documentation stages.",
    problemSolved:
      "Reduce recurring questions about structure, standardization and the development of academic project documentation.",
    solution:
      "An environment with section-by-section guidance, a standard documentation structure and support materials.",
    technicalChallenges: [
      "Translate academic requirements into a clear workflow.",
      "Organize guidance and supporting content in an understandable interface.",
    ],
    learnings: [
      "Apply technology to the organization of educational processes.",
      "Design around students' needs.",
    ],
  },
};

export const educationEnglish: Record<
  string,
  Pick<Education, "name" | "type" | "focus" | "description">
> = {
  "edu-001": {
    name: "Intellectual Property and Technology Transfer for Innovation",
    type: "Professional Master's programme",
    focus: "Intellectual property and technology transfer",
    description:
      "Graduate programme focused on research and technological innovation, intellectual property and technology transfer.",
  },
  "edu-002": {
    name: "Systems Analysis and Development",
    type: "Undergraduate technology degree",
    focus: "Software engineering",
    description:
      "Higher education technology programme focused on software development, systems architecture, software engineering, networks and robotics fundamentals.",
  },
};

export const experienceEnglish: Record<
  string,
  Pick<ProfessionalExperience, "role" | "description" | "period">
> = {
  "prof-001": {
    role: "Software Developer",
    period: { start: "Jul 2026", end: "Present" },
    description:
      "Maintain and improve ERP software for agribusiness using Delphi and Firebird. Implement new features, resolve defects and optimize existing processes to improve reliability and efficiency for users.",
  },
  "prof-002": {
    role: "Higher Education Lecturer",
    period: { start: "Feb 2026", end: "Present" },
    description:
      "Teach foundational computing topics in higher education, including propositional logic, truth tables, logical reasoning, applied mathematics and the foundations of algorithms and programming.",
  },
  "prof-003": {
    role: "Mid-level Support Analyst",
    period: { start: "Jul 2023", end: "Jul 2026" },
    description:
      "Provided technical support, handled complex issues and helped customers operate business systems. Analysed problems, guided users, delivered online and in-person training and shared knowledge with the team to improve support processes.",
  },
  "prof-004": {
    role: "Inventory Clerk",
    period: { start: "Feb 2023", end: "Jul 2023" },
    description:
      "Organized stock, received and inspected goods, prepared orders and supported customer service. Developed an understanding of reliable inventory operations and internal processes.",
  },
  "prof-005": {
    role: "Administrative and Operations Assistant",
    period: { start: "Jan 2020", end: "Jan 2023" },
    description:
      "Supported administrative and operational routines, including office errands, invoice issuance, forestry documents and general office activities. Built discipline, responsibility and a practical understanding of business processes.",
  },
};

export const philosophyEnglish = {
  focus:
    "Software development and technological solutions focused on process analysis, recognizing improvement opportunities and applying technology to the needs of users and businesses.",
  philosophy:
    "Software development is more than writing code. It begins with understanding people, processes and needs, identifying opportunities to improve what exists or create new solutions. I value collaboration, organization and continuous learning, applying technology in practical ways to deliver results and support innovation.",
  strengths: [
    "Process and business rule analysis",
    "Continuous learning and adaptation",
    "Software development and improvement",
    "Cross-functional collaboration and clear communication",
    "Identifying problems and opportunities",
    "Knowledge sharing",
  ],
};

type ArticleTranslation = Pick<
  Article,
  "title" | "summary" | "category" | "tags"
> &
  Pick<
    Partial<Article>,
    "content" | "keyPoints" | "references" | "readingTime"
  >;

export const articlesEnglish: Record<string, ArticleTranslation> = {
  "art-001": {
    title:
      "Artificial Intelligence, C and Assembly: are we entering a new era (or a return to one) of programming languages?",
    summary:
      "A reflection on the possible renewed use of low-level languages, the efficiency of AI-generated code and the importance of human oversight in software development.",
    category: "Artificial Intelligence",
    tags: [
      "Artificial Intelligence",
      "C",
      "Assembly",
      "Software Engineering",
      "Code Optimization",
    ],
    content: [
      "The advances of artificial intelligence tools in programming raise an interesting question: what if the future of software development involves not only increasingly abstract languages but also a return to low-level languages such as C and Assembly? This possibility, discussed in a video by Safe Source, prompted this reflection.",
      "Why a low-level language?",
      "Using low-level languages to improve processing, reduce resource consumption and optimize storage is an interesting prospect. C, particularly in its classic approach associated with Kernighan and Ritchie, offers control over machine resources and proximity to hardware. Assembly provides even more specific control, although it can substantially increase development and maintenance complexity.",
      "However, I believe a renewed interest in these languages would not mean simply abandoning existing technologies. Another important consideration is the modernization of legacy systems. COBOL is an example in corporate and banking systems, where older applications still perform essential functions. These technologies remain not necessarily because they are ideal for every new project, but because they contain business rules, integrations and dependencies that must continue to work correctly.",
      "AI can help analyse legacy code, document features, identify dependencies and automate parts of a migration. Even so, faster code production does not remove the need for validation, regression testing and ensuring that the new system preserves its business rules. For this reason, even if modernization becomes faster, I do not consider a widespread migration inevitable in the short term.",
      "Despite these possibilities, I believe the quality of AI-generated code is a fundamental issue. In my experience with these tools, the first solution is not always the most appropriate one (in fact, it rarely is). In many cases the code works, but it could be simpler, more efficient, more secure or better aligned with the project's architecture.",
      "There is a difference between producing code that meets an immediate requirement and building a sustainable solution. A program may deliver the expected result while consuming unnecessary resources, introducing excessive complexity, handling errors poorly or becoming difficult to maintain and evolve.",
      "For large systems, efficiency should not be assessed only in terms of execution speed. Memory consumption, scalability, security, readability and maintenance costs matter according to the context. Likewise, migrating a program to C or Assembly does not automatically guarantee better efficiency: implementation quality, algorithms and the application's characteristics remain decisive.",
      "I therefore see artificial intelligence as a tool that can increase productivity, but its results need critical evaluation. Developers remain responsible for understanding the problem, reviewing technical decisions, testing behaviour and verifying that the solution truly meets its requirements.",
      "I believe AI models can still evolve substantially in code generation, architecture understanding and identifying optimization opportunities. We can imagine tools that analyse different implementations, compare their performance and select more appropriate alternatives for each situation.",
      "Even so, I do not think it is safe to assume this evolution will eliminate human oversight. The more critical a system is, the more important it is to demonstrate that it works correctly, protects data, meets requirements and behaves predictably. In financial, industrial, medical or infrastructure applications, an error can have consequences far beyond a programming defect.",
      "Advances in quantum computing and post-quantum cryptography also reinforce the importance of following technological developments rigorously. Although these areas have their own challenges and do not directly determine the future of code generation, they show that computing evolution requires specialized knowledge, risk assessment and continuous learning.",
      "In the future, supervision may become less manual and more automated, with agents able to execute tests, verify code properties, analyse vulnerabilities and monitor systems. Yet automating checks is not the same as eliminating technical responsibility. Acceptance criteria, exceptional situations and acceptable risk still need to be defined.",
      "For me, the main challenge is not choosing between manual programming and using AI, nor predicting which language will dominate the future. It is understanding the fundamentals of computing well enough to evaluate the solutions these tools produce.",
    ],
    keyPoints: [
      "AI may favour low-level languages in applications requiring greater control over processing and memory.",
      "Legacy modernization involves business rules, integrations, testing and risk, not just code conversion.",
      "Functional code is not necessarily efficient, secure or easy to maintain.",
      "AI can automate parts of review and testing, but it does not remove technical responsibility.",
      "Computing fundamentals remain essential for critically assessing AI-generated code.",
    ],
    references: [
      {
        title: "Video: Safe Source",
        url: "https://www.youtube.com/watch?v=cbloz65iVVM",
      },
      {
        title: "Original LinkedIn publication",
        url: "https://www.linkedin.com/posts/joao-a-cordeiro_c-padr%C3%A3o-kernighan-ritchie-%C3%A9-a-linguagem-share-7506677296770994176-0bNC/",
      },
    ],
  },
  "art-002": {
    title: "Incremental innovation: the value of improving what already exists",
    summary:
      "Innovation does not always start from scratch. Improving an interface, reorganizing a process or enhancing a feature can represent innovation when a change is actually implemented and creates value.",
    category: "Innovation",
    tags: ["Process Analysis", "Business Rules", "Incremental Innovation"],
    content: [
      "When we talk about innovation, the first thing that often comes to mind is technology considered revolutionary: artificial intelligence, autonomous industrial robots, self-driving cars, vehicles propelled by compressed air and many other inventions that seem to come from science fiction.",
      "But does every innovation need to be that grand and different?",
      "Imagine a customer support team responsible for helping people use a system. Providing good support requires access to a great deal of information: customer records, the customer's industry, how the system works and, depending on the issue, knowledge of operating systems, computer networks and other technologies.",
      "In short, a lot of knowledge is needed to provide fast and accurate support. Naturally, not everything will be memorized. That is why it is important to have ways of consulting information when necessary.",
      "The problem begins when each type of information is scattered across a different place. An agent may need one tool to find customer data, another to retrieve technical guidance and a third to check internal procedures. Depending on the situation, they may spend more time searching for information than actually helping the customer solve the problem.",
      "Now imagine that the information is organized and centralized in one environment, allowing the team to find what it needs more easily. It may seem like a simple change, but this reorganization can significantly improve the support process. Search time may fall, the team may work more efficiently and the customer may receive a response sooner.",
      "Notice that there was no need to invent a new technology or develop a revolutionary system. The improvement came from identifying a problem that already existed in a process. This is exactly where we can find opportunities for innovation that often go unnoticed.",
      "What is incremental innovation?",
      "Innovation is not entirely tied to creating new technologies. It can also happen through improvements to processes, products, services and the way organizations carry out their activities. Examples include reorganizing information to help a team, automating a repetitive task, creating an indicator to better understand company performance or improving an existing feature. These changes do not have to start from scratch. Often the structure already works, resources are available and the process is understood. What is missing is a better way to use them.",
      "This is the context of incremental innovation, characterized by progressive improvements to existing products, services or processes. It does not mean that every change automatically qualifies as innovation. An improvement should represent a meaningful change compared with what existed before and should have been put into use.",
      "On the other hand, radical innovations involve much deeper changes to existing solutions. Examples can be found in scientific research into treatments for people with impaired motor function, new technologies for treating diabetes and fully electric passenger aircraft. Such initiatives can require years of research, experimentation, investment and refinement, especially when they involve relatively unexplored technologies.",
      "That does not make incremental innovation less important. While some innovations aim to transform the way an activity is performed, others improve what we use every day. Both can contribute to technological development and improvements in society.",
      "Where does incremental innovation appear in software?",
      "In software development, opportunities for innovation take many forms. Imagine a process requiring a user to visit several screens, fill in repeated information and complete multiple steps. A possible improvement is to reorganize the flow so that some information is filled automatically and actions are centralized in one or two screens. The objective stays the same, but the path becomes simpler.",
      "Another example is the presentation of information. A screen or report may contain all the necessary data and still be difficult to understand. Important information may not stand out, fields may be poorly arranged and actions may require more attention than they should. Reorganizing the interface can help users find information and make sense of it.",
      "The same trend can be observed when artificial intelligence is incorporated into systems. Features that previously required several manual actions may gain classification tools, automatic suggestions, information interpretation and support for carrying out certain tasks.",
      "However, using newer technology does not guarantee a better solution. Before implementing a change, we must understand how the tool works, know the customer's process and evaluate whether the solution really addresses the need. We also have to consider whether users will be able to use the new feature, whether training is required, what impacts the change may cause and whether the development is technically and economically feasible.",
      "There is little point in turning a simple process into something technologically sophisticated if it becomes harder to use. I therefore believe one of the most important parts of software development is understanding the problem before choosing the technology to solve it.",
      "My perspective: software development and innovation research",
      "I believe innovation is much closer to our reality than we often imagine. When we genuinely understand a process and its purpose, we begin to see opportunities to simplify activities, automate tasks, organize information and improve how work is done.",
      "My professional experience has greatly contributed to this perspective.",
      "During my work in systems support, I had direct contact with users, their questions, operational difficulties and different business rules. This helped me understand that a problem presented as a technical difficulty is often also related to process organization. Now, working in software development, I can observe these situations from another perspective.",
      "Technical knowledge expands the possibilities for solutions, whether improving existing features, reorganizing interface information or developing new resources that centralize previously scattered actions. At the same time, my studies in the Master's programme in Intellectual Property and Technology Transfer for Innovation have broadened my understanding. Scientific research and discussions about innovation have helped me connect academic concepts with situations I encounter professionally.",
      "I still have much to learn, but this combination of experiences reinforces an idea I find important: technology should be a means of solving problems, not the final objective of a solution.",
      "Conclusion: improving is also innovating",
      "When we think about innovation, we need not look only at major inventions or the latest technologies. Many opportunities lie in our daily processes, the systems we use and the difficulties we have come to consider normal simply because we are used to them. Of course, not every change is innovation. But meaningful, implemented changes that create value demonstrate how improving what already exists can also contribute to technological progress.",
      "For me, one of the most important lessons is that innovation begins long before writing code or choosing a tool. It begins with observing, questioning, understanding needs and identifying opportunities.",
      "Before thinking about creating something completely new, perhaps it is worth asking a simpler question: what already exists that could work better?",
    ],
    keyPoints: [
      "Understanding business rules makes it easier to identify actions that can be simplified.",
      "Innovation may be found in the difficulties we have come to consider normal simply because we are used to them.",
    ],
  },
};
