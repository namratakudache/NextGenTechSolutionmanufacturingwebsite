// ============ EDITABLE CONTENT: replace every PLACEHOLDER value ============
export const site = {
  name: "Nextgen Tech Solution", // PLACEHOLDER
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com", // PLACEHOLDER domain
  description: "Precision machining and industrial automation solutions. Custom-engineered precision parts, CNC machining, and industrial automation designed to meet your manufacturing requirements",
  directorName: "Mr. Swapnil Bhimai",
  phone: "+91 9112100809", email: "info@nextgentechsol.in", location: "Shed no. 1 & 2, Dangat Estate, NDA Rd, Shivane, Pune-411023, Maharashtra, India ", // PLACEHOLDERS
  socials: [] as { label: string; href: string }[], // add only real URLs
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
  { label: "Certifications", href: "/certifications" },
  { label: "Contact", href: "/contact" },
];
export const hero = { headline: "Precision Parts and Automation, Built to Your Specifications.", sub: "We deliver high-quality manufacturing and innovative engineering solutions that help our clients succeed." };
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
  vision: "To contribute to the future of manufacturing through precision engineering and practical automation solutions. To build lasting partnerships by helping customers meet their evolving production needs.",
  mission: "To deliver precision parts and automation solutions shaped around our customers’ requirements, with a focus on quality, reliability, and collaboration.",
};
export const whatWeDo = {
  eyebrow: "WHAT WE DO",
  title: "Precision Solutions for Modern Manufacturing",
  services: [
    { title: "Design Services", href: "/contact" },
    { title: "Industrial Automation", href: "/solutions" },
    { title: "Machining", href: "/solutions" },
    { title: "Fabrication", href: "/contact" },
    { title: "Technical Consultancy", href: "/contact" },
  ],
};
export const approvedCustomerLogos: { name: string; src: string }[] = [];
export const confirmedServiceLocations: string[] = [];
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
export const solutions = [ // SAMPLE categories
  { title: "CNC machining", text: "[Edit description.]" }, { title: "Industrial automation", text: "[Edit description.]" },
  { title: "Precision components", text: "[Edit description.]" }, { title: "Custom engineering", text: "[Edit description.]" },
].map((s) => ({ ...s, href: "/#contact" }));
export const capabilities = { title: "Capabilities", body: "[Edit: describe your manufacturing and automation capabilities. Do not list machines, tolerances or capacity unless confirmed.]" };
export const industries = ["[Industry 1]", "[Industry 2]", "[Industry 3]", "[Industry 4]"]; // SAMPLE
export const quality = { title: "Our quality approach", body: "[Edit: general description of inspection, documentation and continuous improvement.]" };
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
    placeholder: "e.g., +91 98765 43210",
    required: true,
    autoComplete: "tel",
  },
  {
    name: "interest",
    label: "Area of Interest",
    type: "select",
    placeholder: "Choose a service",
    options: [
      "CNC machining",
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
