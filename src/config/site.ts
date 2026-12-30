// ============ EDITABLE CONTENT: replace every PLACEHOLDER value ============
export const whatsappNumber = "919112100809";
export const whatsappGreeting = "Hello, I would like to know more about your services.";
export const whatsappUrl = (message = whatsappGreeting) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const site = {
  name: "Nextgen Tech Solution", 
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nextgentechsol.in",
  description: "Precision machining and industrial automation solutions. Custom-engineered precision parts, CNC machining, and industrial automation designed to meet your manufacturing requirements",
  directorName: "Mr. Swapnil Bhimai",
  phone: "+91 9112100809", email: "info@nextgentechsol.in", location: "Shed no. 1 & 2, Dangat Estate, NDA Rd, Shivane, Pune-411023, Maharashtra, India ", // PLACEHOLDERS
  socials: [   { label: "WhatsApp", href: whatsappUrl() },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597922473071" },
  { label: "Instagram", href: "https://www.instagram.com/nextgen_techsolution/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/nextgen-tech-solution/" },
  ] as { label: string; href: string }[], // Add verified social links only.
  whatsappNumber,
  whatsappGreeting,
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
    label: "Design Services & Technical Consultancy",
    href: "/expertise/machining-services",
    children: [
{ label: "Concept Development & Industrial Design", href: "/expertise/machining-services#concept-development" },
{ label: "SPM & Fixture Design", href: "/expertise/machining-services#spm-fixture-design" },
{ label: "3D CAD Modelling & 2D Drafting", href: "/expertise/machining-services#3d-cad-modelling" },
{ label: "Reverse Engineering", href: "/expertise/machining-services#reverse-engineering" },
{ label: "Legacy Data Migration", href: "/expertise/machining-services#legacy-data-migration" },
{ label: "Technical Consultancy", href: "/expertise/machining-services#technical-consultancy" },

    ],
  },

  {
    label: "Industrial Automation",
    href: "/expertise/industrial-automation",
    children: [
  { label: "Press Machines", href: "/expertise/press-machines" },
// { label: "Hydraulic Press Machines", href: "/expertise/press-machines/hydraulic-press-machines" },
// { label: "Pneumatic Press Machines", href: "/expertise/press-machines/pneumatic-press-machines" },
// { label: "Hydro-Pneumatic Press Machines", href: "/expertise/press-machines/hydro-pneumatic-press-machines" },
{ label: "Assembly & Fastening Systems", href: "/expertise/industrial-automation/assembly-fastening" },
{ label: "Customised Machining Units", href: "/expertise/industrial-automation/customised-machining-units" },
{ label: "Marking & Traceability Systems", href: "/expertise/industrial-automation/marking-traceability" },
{ label: "Testing & Inspection Systems", href: "/expertise/industrial-automation/testing-inspection" },
{ label: "Robotics", href: "/expertise/industrial-automation/robotics" },
{ label: "Material Handling Systems", href: "/expertise/industrial-automation/material-handling" },
{ label: "End-of-Line (EOL) Systems", href: "/expertise/industrial-automation/eol-systems" },
{ label: "Other Customised Solutions", href: "/expertise/industrial-automation/other-customised-solutions" },
    
    ],
  },
   {
    label: "Fixtures",
    href: "/expertise/fixtures",
    children: [
    { label: "VMC Fixtures", href: "/expertise/fixtures#vmc-fixtures" },
{ label: "CNC Fixtures", href: "/expertise/fixtures#cnc-fixtures" },
{ label: "Welding Fixtures", href: "/expertise/fixtures#welding-fixtures" },
{ label: "Pneumatic & Hydraulic Fixtures", href: "/expertise/fixtures#pneumatic-hydraulic-fixtures" },
{ label: "Checking Fixtures", href: "/expertise/fixtures#checking-fixtures" },
{ label: "Workholding Fixtures", href: "/expertise/fixtures#workholding-fixtures" },
    ],
  },
{
  label: "Precision Component Machining & Fabrication",
  href: "/expertise/fabrication",
  children: [
    {
      label: "Machining",
      href: "/expertise/fabrication#machining",
      children: [
        { label: "CNC Turning", href: "/expertise/fabrication#cnc-turning" },
        { label: "CNC Milling & Drilling", href: "/expertise/fabrication#cnc-milling-drilling" },
        { label: "Conventional Machining", href: "/expertise/fabrication#conventional-machining" },
      ],
    },
    {
      label: "Fabrication",
      href: "/expertise/fabrication#fabrication",
      children: [
        { label: "Stainless Steel (SS)", href: "/expertise/fabrication#ss-fabrication" },
        { label: "Mild Steel (MS)", href: "/expertise/fabrication#mild-steel" },
        { label: "Aluminium", href: "/expertise/fabrication#aluminium" },
      ],
    },
  ],
},

];
export const hero = {
  headline: "Precision machining\nand automation,\nbuilt around your process.",
  sub: "Industrial automation, precision components, and custom engineering tailored to your manufacturing requirements.",
};
export const intro = {
  title: "Industrial Automation and Precision Engineering",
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
    
{
  title: "Design Services & Technical Consultancy",
  description: "Engineering design and technical expertise to turn ideas into production-ready solutions.",
  href: "/expertise/machining-services",
  image: "/images/services/design&customEngineering.jpg"
},
{
  title: "Industrial Automation",
  description: "Custom automation systems that enhance productivity, precision, and operational efficiency.",
  href: "/expertise/industrial-automation",
  image: "/images/services/industrial_automation.jpg"
},
{
  title: "Fixtures",
  description: "Precision-engineered fixtures for accurate positioning and reliable workholding.",
  href: "/expertise/machining-services",
  image: "/images/fixtures/fixure.png"
},
{
  title: "Precision Component Machining & Fabrication",
  description: "Precision-machined components and fabrication solutions built to exact specifications.",
  href: "/expertise/fabrication",
  image: "/images/services/fabrication.jpeg"
}

  // {
  //   title: "Design Services & Technical Consultancy",
  //   description: "From concept development to detailed engineering, we provide design expertise and technical guidance to turn your ideas into practical, production-ready solutions.",
  //   href: "/expertise/machining-services",
  //   image: "/images/services/design&customEngineering.jpg"
  // },
  // {
  //   title: "Industrial Automation",
  //   description: "We design and develop customised automation systems that improve production efficiency, accuracy, consistency, and overall operational performance.",
  //   href: "/expertise/automated-machines",
  //   image: "/images/services/industrial_automation.jpg"
  // },
  // {
  //   title: "Fixtures",
  //   description: "We design and manufacture precision-engineered fixtures that ensure accurate positioning, secure workholding, and consistent results across machining and manufacturing operations.",
  //   href: "/expertise/machining-services",
  //   image: "/images/services/precision_components_machining.jpg"
  // },
  // {
  //   title: "Precision Component Machining & Fabrication",
  //   description: "We deliver precision-machined components and customised fabrication solutions, manufactured to meet exact specifications, dimensional accuracy, and quality requirements.",
  //   href: "/expertise/fabrication",
  //   image: "/images/services/fabrication.jpeg"
  // }
]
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
      title: "Manufacturing expertise",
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
      title: "Project support and Service support",
      description: "Get support and communication throughout the stages agreed for your project.",
      icon: "support",
    },
    {
      title: "On Time Delivery",
      description: "We are committed to delivering every project on time, maintaining the highest standards of quality, and ensuring reliable execution at every stage.",
      icon: "factory",
    },
  ],
};
export const approvedCustomerLogos: { name: string; src: string }[] = [
    { name: "Saideep Moulding Industries", src: "/images/customers/Picture1.png" },
  { name: "Peppermint robotics", src: "/images/customers/Picture2.png" },
  { name: "Stanley", src: "/images/customers/Picture3.png" },
  { name: "Southco", src: "/images/customers/Picture4.png" },
  { name: "", src: "/images/customers/Picture5.png" },
  { name: "Customer 6", src: "/images/customers/Picture6.png" },
{ name: "Customer 7", src: "/images/customers/Picture7.png" },
{ name: "Customer 8", src: "/images/customers/Picture8.png" },
{ name: "Customer 9", src: "/images/customers/Picture9.png" },
{ name: "Customer 10", src: "/images/customers/Picture10.png" },
{ name: "Customer 11", src: "/images/customers/Picture11.png" },
{ name: "Customer 12", src: "/images/customers/Picture12.png" },
{ name: "Customer 13", src: "/images/customers/Picture13.png" },
{ name: "Customer 14", src: "/images/customers/Picture14.png" },
{ name: "Customer 15", src: "/images/customers/Picture15.png" },
{ name: "Customer 16", src: "/images/customers/Picture16.png" },
{ name: "Customer 17", src: "/images/customers/Picture17.png" },
{ name: "Customer 18", src: "/images/customers/Picture18.png" },
{ name: "Customer 19", src: "/images/customers/Picture19.png" },
{ name: "Customer 20", src: "/images/customers/Picture20.png" },
];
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
  { title: "Design Services & Technical Consultancy" },
  { title: "Industrial Automation" },
  { title: "Fixtures" },
  { title: "Precision Component Machining & Fabrication" },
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
      "Design Services",
      "Industrial automation",
      "Fixtures",
      "Precision components Machining",
      "Fabrication",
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
