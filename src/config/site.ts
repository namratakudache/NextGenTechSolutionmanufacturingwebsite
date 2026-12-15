// ============ EDITABLE CONTENT: replace every PLACEHOLDER value ============
export const site = {
  name: "Nextgen Tech Solution", // PLACEHOLDER
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nextgentechsol.in",
  description: "Precision machining and industrial automation solutions. Custom-engineered precision parts, CNC machining, and industrial automation designed to meet your manufacturing requirements",
  directorName: "Mr. Swapnil Bhimai",
  phone: "+91 9112100809", email: "info@nextgentechsol.in", location: "Shed no. 1 & 2, Dangat Estate, NDA Rd, Shivane, Pune-411023, Maharashtra, India ", // PLACEHOLDERS
  socials: [   { label: "WhatsApp", href: "https://wa.me/919112100809" },
    { label: "Facebook", href: "https://www.facebook.com/your-company-page" },
  { label: "Instagram", href: "https://www.instagram.com/namratakudache2709/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/your-company" },
  { label: "YouTube", href: "https://www.youtube.com/@your-company" },] as { label: string; href: string }[], // Add verified social links only.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "9112100809", // digits only, e.g. 15551234567
  whatsappGreeting: "Hello, I would like to know more about your services.",
  // Structured data is emitted only for fields that are filled in (not bracketed placeholders).
  address: "",
  certifications: [] as { name: string; imageSrc?: string }[], // add real certifications only
};
export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Expertise", href: "/expertise" },
  { label: "Industries", href: "/industries" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
];
export type ExpertiseMenuItem = {
  label: string;
  href?: string;
  children?: ExpertiseMenuItem[];
};

export const expertiseMenu: ExpertiseMenuItem[] = [
  {
    label: "Machining Services",
    href: "/expertise/machining-services",
    children: [
      { label: "M Grade 1", href: "/expertise/machining-services#m-grade-1" },
    ],
  },
  {
    label: "Fabrication",
    href: "/expertise/fabrication",
    children: [
      { label: "SS Fabrication", href: "/expertise/fabrication#ss-fabrication" },
      { label: "Mild Steel", href: "/expertise/fabrication#mild-steel" },
      { label: "Aluminium", href: "/expertise/fabrication#aluminium" },
    ],
  },
  {
    label: "Automated Machines",
    href: "/expertise/automated-machines",
    children: [
      { label: "Press Machines", href: "/expertise/automated-machines#press-machines" },
      { label: "Marking System / Laser Marking System", href: "/expertise/automated-machines#marking-systems" },
      { label: "Leak Testing System", href: "/expertise/automated-machines#leak-testing-system" },
      { label: "Machine Vision System", href: "/expertise/automated-machines#machine-vision-system" },
      { label: "Conveyors", href: "/expertise/automated-machines#conveyors" },
      { label: "Robotics", href: "/expertise/automated-machines#robotics" },
    ],
  },
  {
    label: "Engineered Solutions for Factory Automation",
    href: "/expertise/engineered-solutions",
    children: [
      { label: "Mechanical Design Services", href: "/expertise/engineered-solutions#mechanical-design-services" },
      { label: "Machinery & Automated System Design", href: "/expertise/engineered-solutions#machinery-design" },
      { label: "Special Purpose Machines (SPM)", href: "/expertise/engineered-solutions#special-purpose-machines" },
      { label: "Machining and Fabrication", href: "/expertise/engineered-solutions#machining-fabrication" },
      { label: "Fixtures", href: "/expertise/engineered-solutions#fixtures" },
    ],
  },
];
export const hero = { headline: "Precision machining and automation, built around your process.", sub: "Custom engineering, precision components, and industrial automation shaped around your manufacturing requirements." };
export const intro = {
  title: "Precision Engineering and Industrial Automation",
body: [
  "Founded in 2021, NextGenTech Solution provides precision manufacturing and industrial automation solutions tailored to customer requirements. We work with clients to understand their specifications and support projects with a focus on engineering, quality, and dependable service.",
  "Our solutions include precision parts, CNC machining, industrial automation, and custom engineering. From understanding project requirements to delivering the agreed solution, we aim to help customers improve their manufacturing processes and meet their production needs.",
  "We believe effective engineering starts with close collaboration and a clear understanding of each project. Our commitment is to provide practical, carefully engineered solutions that create lasting value for our customers.",
],
  values: [
    { title: "Precision", text: "We follow customer drawings and specifications carefully, with attention to dimensional accuracy at each stage of production" },
    { title: "Quality", text: "We check our work against customer specifications at every stage, helping ensure each part meets the agreed quality requirements." },
    { title: "Support", text: "Our team works closely with customers to understand their needs and provide support throughout each project." },
  ],
};
export const visionMission = {
  vision: "Our vision is to reshape industries and transform the way businesses operate. We aim to create a world where automation drives progress, enhances human potential, and enables a more sustainable and interconnected future.Driving innovation to build smarter, more sustainable industries.",
  mission: "Our mission is to empower businesses with automation solutions that enhance operational efficiency, improve productivity, reduce costs, and strengthen their competitive advantage. We strive to create lasting value for our clients through high-quality, customizable automation systems and exceptional customer service.",
};
export const whatWeDo = {
  eyebrow: "WHAT WE DO",
  title: "Precision Solutions for Modern Manufacturing",
  services: [
    { title: "Design & Custom Engineering", description: "Engineering support shaped around your drawings, requirements, and production needs.", href: "/expertise/engineered-solutions",image: "/images/services/design&customEngineering.jpg" },
    { title: "Industrial Automation", description: "Automation solutions planned around your process and operating requirements.", href: "/expertise/automated-machines",image: "/images/services/industrial_automation.jpg" },
    { title: "Precision Components Machining", description: "Machined components produced to the specifications agreed for your project.", href: "/expertise/machining-services",image: "/images/services/precision_components_machining.jpg" },
    { title: "Fabrication", description: "Fabrication work coordinated to your project drawings and requirements.", href: "/expertise/fabrication",image: "/images/services/fabrication.jpeg" },
    { title: "Fixtures", description: "Fixtures designed to support your manufacturing and assembly processes.", href: "/expertise/engineered-solutions#fixtures" ,image: "/images/services/fixtures.jpg"},
    { title: "Technical Consultancy", description: "Discuss a manufacturing challenge with the team before defining a project scope.", href: "/contact" ,image: "/images/services/technical_consultancy.jpg"},
  ],
};
export const whyChooseUs = {
  eyebrow: "WHY CHOOSE US",
  title: "Why Choose NextGenTech Solution",
  points: [
    {
      title: "Built to your specifications",
      description: "We review your drawings and requirements to understand the scope before recommending a solution.",
      icon: "ruler",
    },
    {
      title: "Machining and automation expertise",
      description: "Access precision machining, custom engineering, and industrial automation solutions through one team.",
      icon: "gear",
    },
    {
      title: "Collaborative approach",
      description: "We work with your team through project discussions, design reviews, and delivery planning.",
      icon: "people",
    },
    {
      title: "Quality focused",
      description: "We check work against agreed project requirements and quality expectations.",
      icon: "check",
    },
    {
      title: "Project support",
      description: "Get support and communication throughout the stages agreed for your project.",
      icon: "support",
    },
    {
      title: "Practical manufacturing focus",
      description: "We aim to provide solutions that address real production needs and fit your operating environment.",
      icon: "factory",
    },
  ],
};
export const approvedCustomerLogos: { name: string; src: string }[] = [];
export const ourProcess = {
  eyebrow: "OUR PROCESS",
  title: "Our Main Processes",
  steps: [
    {
      title: "Discovery",
      description: [
        "Collaboration with clients to ensure clarity of goals & requirements.",
        "Recommendations on the problems.",
      ],
      icon: "discovery",
    },
    {
      title: "Research",
      description: [
        "Looking into the companies requirements and the audience to which we are trying to reach.",
      ],
      icon: "research",
    },
    {
      title: "Idea Generation",
      description: [
        "Looking into possible executions by brainstorming multiple ideas.",
      ],
      icon: "ideaGeneration",
    },
    {
      title: "Idea Development",
      description: [
        "Optimising the ideas, having decisions on them & implementing it into rough draft.",
      ],
      icon: "ideaDevelopment",
    },
    {
      title: "Revisions",
      description: [
        "Having an alignment with the client to revision & final approvals.",
      ],
      icon: "revisions",
    },
    {
      title: "Execution",
      description: [
        "Detailing of all the required parameters by implementing all optimal processes to get required results & final testings.",
      ],
      icon: "execution",
    },
    {
      title: "Delivery",
      description: [
        "Managing all the aspects of on time delivery of final product for output according to vendor timelines.",
      ],
      icon: "delivery",
    },
    {
      title: "Follow Up",
      description: [
        "Review of goals & outcomes for overall client satisfaction.",
        "Providing recommendation on follow up actions.",
      ],
      icon: "followUp",
    },
  ],
} as const;
export const solutions = [
  { title: "Design Services" }, { title: "Industrial automation" },
  { title: "Precision components Machining" }, { title: "Fabrication" },{ title: "Fixtures" },{ title: "Custom engineering" },
].map((s) => ({ ...s, href: "/contact" }));
export type Field = { name: string; label: string; placeholder:string; type: "text" | "email" | "tel" | "select" | "textarea"; required?: boolean; options?: string[]; autoComplete?: string };
// ===== CONTACT FORM FIELDS: TEMPORARY SAMPLE. Add, remove or reorder here. =====
export const formFields: Field[] = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "Enter your full name",
    required: true,
    autoComplete: "name",
  },
  {
    name: "company",
    label: "Company Name",
    type: "text",
    placeholder: "Enter your company name",
    autoComplete: "organization",
  },
  {
    name: "email",
    label: "Work Email",
    type: "email",
    placeholder: "name@company.com",
    required: true,
    autoComplete: "email",
  },
  {
    name: "industry",
    label: "Your Industry",
    type: "text",
    placeholder: "e.g., Automotive or Aerospace",
    required: true,
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "Enter your number",
    required: true,
    autoComplete: "tel",
  },
  {
    name: "interest",
    label: "Area of Interest",
    type: "select",
    placeholder: "Choose a service",
    options: [
      
      "Industrial automation",
      "Precision components",
      "Custom engineering",
    ],
  },
  {
    name: "message",
    label: "Project Details",
    type: "textarea",
    placeholder: "Briefly describe your requirements, quantity, or timeline.",
    required: true,
  },
];
export const isPlaceholder = (v: string) => !v || v.startsWith("[");
