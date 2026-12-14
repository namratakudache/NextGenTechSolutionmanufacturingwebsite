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
  { label: "Our Expertise", href: "/solutions" },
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
    children: [
      { label: "M Grade 1", href: "/solutions" },
    ],
  },
  {
    label: "Fabrication",
    children: [
      { label: "SS Fabrication", href: "/solutions" },
      { label: "Mild Steel", href: "/solutions" },
      { label: "Aluminium", href: "/solutions" },
    ],
  },
  {
    label: "Automated Machines",
    children: [
      {
        label: "Press Machines",
        children: [
          { label: "Pneumatic", href: "/solutions" },
          { label: "Hydraulic", href: "/solutions" },
          { label: "Bearing", href: "/solutions" },
        ],
      },
      { label: "Heating Chambers & Cooling Chambers", href: "/solutions" },
      {
        label: "Marking System / Laser Marking System",
        children: [
          { label: "Leak Testing System", href: "/solutions" },
          { label: "Machine Vision System", href: "/solutions" },
          { label: "Conveyors", href: "/solutions" },
          { label: "Robotics", href: "/solutions" },
        ],
      },
    ],
  },
  {
    label: "Engineered Solutions for Factory Automation",
    children: [
      {
        label: "Mechanical Design Services",
        children: [
          { label: "Machinery & Automated System Design", href: "/solutions" },
        ],
      },
      { label: "Special Purpose Machines (SPM)", href: "/solutions" },
      { label: "Machining and Fabrication", href: "/solutions" },
      { label: "Fixtures", href: "/solutions" },
    ],
  },
];
export const industriesMenu = [
  { label: "Automation Industries", href: "/contact" },
  { label: "Automation", href: "/contact" },
  { label: "General Industrial", href: "/contact" },
  { label: "Oil & Gas Industry", href: "/contact" },
  { label: "Food Industry", href: "/contact" },
  { label: "Consumer Appliance Manufacturing", href: "/contact" },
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
    { title: "Design & Custom Engineering", description: "Engineering support shaped around your drawings, requirements, and production needs.", href: "/solutions",image: "/images/services/design&customEngineering.jpg" },
    { title: "Industrial Automation", description: "Automation solutions planned around your process and operating requirements.", href: "/solutions",image: "/images/services/industrial_automation.jpg" },
    { title: "Precision Components Machining", description: "Machined components produced to the specifications agreed for your project.", href: "/solutions",image: "/images/services/precision_components_machining.jpg" },
    { title: "Fabrication", description: "Fabrication work coordinated to your project drawings and requirements.", href: "/solutions",image: "/images/services/fabrication.jpeg" },
    { title: "Fixtures", description: "Fixtures designed to support your manufacturing and assembly processes.", href: "/solutions" ,image: "/images/services/fixtures.jpg"},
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
// Draft process content for client verification; keep titles, descriptions, and icon keys editable.
export const ourProcess = {
  eyebrow: "OUR PROCESS",
  title: "Our Main Processes",
  steps: [
    {
      title: "Request for Quotation",
      description: "Feasibility study, concept layout design, and detailed budgetary proposal based on client specifications.",
      icon: "quotation",
    },
    {
      title: "Order Acceptance",
      description: "Technical and commercial alignment, specification sign-off, and formal project kickoff.",
      icon: "orderAcceptance",
    },
    {
      title: "Machine Design",
      description: "3D modeling of mechanical structures, electrical schematic design, and digital validation/simulation.",
      icon: "machineDesign",
    },
    {
      title: "Design Approval",
      description: "Collaborative reviews with client engineering teams, incorporating feedback for final design freeze.",
      icon: "designApproval",
    },
    {title:"Procurement Process",
      description:"Sourcing high-grade raw materials, custom-machined components, and industry-standard electronics.",
      icon:"procurement"
    },
    {title:"Assembly & Integration",
      description:"Mechanical assembly, pneumatic/hydraulic piping, control panel wiring, and sensor integration on shop floor.",
      icon:"assemblyIntegration"
    },
    {title:"Validation",
      description:"PLC and HMI programming, signal validation, dry run sequence checks, and logic calibration.",
      icon:"validation"
    },
    {title:"Inspection & Testing",
      description:"Rigorous Internal Factory Acceptance Test (FAT) with actual parts to guarantee performance.",
      icon:"inspectionTesting"
    },
    {title:"Dispatch & Shipping",
      description:"Seaworthy/industrial vacuum packing, rust prevention, secure container loading, and shipment logistics.",
      icon:"dispatchShipping"
    },
    {title:"Commissioning at Site",
      description:"Site installation, Site Acceptance Test (SAT), customer team training, and production support.",
      icon:"commissioning"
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
