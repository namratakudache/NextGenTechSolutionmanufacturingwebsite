// ============ EDITABLE CONTENT: replace every PLACEHOLDER value ============
export const site = {
  name: "NextGenTech Solution", // PLACEHOLDER
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com", // PLACEHOLDER domain
  description: "Precision machining and industrial automation solutions. [Edit this description.]",
  phone: "+91 9112100809", email: "info@nextgentechnology.com", location: "Pune, India", // PLACEHOLDERS
  socials: [] as { label: string; href: string }[], // add only real URLs
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "", // digits only, e.g. 15551234567
  whatsappGreeting: "Hello, I would like to know more about your services.",
  // Structured data is emitted only for fields that are filled in (not bracketed placeholders).
  address: "",
  certifications: [] as { name: string; imageSrc?: string }[], // add real certifications only
};
export const nav = [
  { label: "Home", href: "/" }, { label: "AboutUs", href: "/#about" }, { label: "Solutions & Sevices", href: "/#solutions" },
  { label: "Industries", href: "/#industries" }, { label: "Quality", href: "/#quality" },{ label: "Career", href: "/#career" }, { label: "Certifications", href: "/#certifications" },{ label: "Contact", href: "/#contact" }, 
];
export const hero = { headline: "Precision Parts and Automation, Built to Your Specifications.", sub: "We deliver high-quality manufacturing and innovative engineering solutions that help our clients succeed." };
export const intro = {
  title: "Engineering partner for demanding production",
  body: "Nextgen Tech Solution provides precision manufacturing and automation solutions tailored to customer requirements. We work closely with clients to understand their specifications and deliver carefully engineered results through a commitment to quality, reliability, and service.",
  values: [
    { title: "Precision", text: "[Edit: how you approach accuracy.]" },
    { title: "Quality", text: "[Edit: how you check and document work.]" },
    { title: "Support", text: "[Edit: how customers reach engineers.]" },
  ],
};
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
  { name: "name", label: "Full Name", type: "text",placeholder: "Enter your full name", required: true, autoComplete: "name" },
  { name: "company", label: "Company Name", type: "text",placeholder: "Enter your company name", autoComplete: "organization" },
  { name: "email", label: "Work Email", type: "email",placeholder: "Enter your full name", required: true, autoComplete: "email" },
  { name: "industry", label: "Your Industry", type: "tel",placeholder: "Enter your full name", autoComplete: "tel" ,required: true,},
  { name: "phone", label: "Phone Number", type: "tel", placeholder: "Enter your full name",autoComplete: "tel",required: true, },
  { name: "interest", label: "Area of interest", type: "select",placeholder: "Enter your full name", options: ["CNC machining", "Industrial automation", "Precision components", "Custom engineering"] },
  { name: "message", label: "Message", type: "textarea",placeholder: "Enter your full name", required: true },
];
export const isPlaceholder = (v: string) => !v || v.startsWith("[");
