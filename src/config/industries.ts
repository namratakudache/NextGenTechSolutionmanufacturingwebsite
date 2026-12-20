export type IndustryCapability = { label: string; href: string };
export type IndustryProfile = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  imageLabel: string;
  introduction: string;
  focus: { title: string; description: string; imageLabel: string }[];
  capabilities: IndustryCapability[];
  gallery: string[];
  complianceNote?: string;
  image: string;
};

export const industries: IndustryProfile[] = [
  {
    slug: "automotive", title: "Automotive Industries", shortTitle: "Automotive Industries",
    description: "Supporting automotive manufacturing requirements through precision engineering, specialised machinery, component manufacturing, and automation solutions.",
    imageLabel: "Automotive manufacturing assembly line with robotic arms and vehicle production equipment",
    introduction: "The automotive industry requires precision, consistency, and efficient manufacturing processes. Engineering and automation solutions play an important role in supporting modern automotive production environments.",
    image: "/images/industries-served/automotive-industries.jpg",
    focus: [
      { title: "Automotive Manufacturing", description: "Discuss process layouts, production targets, and station interfaces to define a suitable engineering scope.", imageLabel: "Automotive assembly line" },
      { title: "Component Manufacturing", description: "Machining, fabrication, fixtures, and automation can be considered against confirmed drawings and component requirements.", imageLabel: "Automotive component production" },
      { title: "Automated Assembly Systems", description: "Explore equipment and automation concepts around assembly sequence, part presentation, and operating requirements.", imageLabel: "Robotic automotive manufacturing" },
      { title: "Inspection and Quality Control", description: "Inspection needs can be scoped around agreed criteria, part characteristics, and production interfaces.", imageLabel: "Automotive industrial inspection system" },
      { title: "Material Handling Solutions", description: "Discuss movement and transfer requirements between production and assembly operations.", imageLabel: "Automotive material handling" },
    ],
    capabilities: [
      { label: "Precision Component Machining & Fabrication", href: "/expertise/fabrication" },
      { label: "Machining", href: "/expertise/fabrication#machining" },
      { label: "Fabrication", href: "/expertise/fabrication#fabrication" },
      { label: "Industrial Automation", href: "/expertise/industrial-automation" },
      { label: "Engineered Solutions", href: "/expertise/engineered-solutions#mechanical-design-services" },
      { label: "Fixtures", href: "/expertise/engineered-solutions#fixtures" },
    ],
    gallery: ["Automotive assembly line", "Robotic manufacturing", "Automotive component production", "Industrial inspection system"],
  },
  {
    slug: "automation", title: "Automation", shortTitle: "Automation",
    description: "Supporting industrial automation requirements through automated machinery, mechanical design, robotic systems, and customised engineering solutions.",
    imageLabel: "Industrial automation facility with robotic arms and automated production systems",
    introduction: "Industrial automation helps improve manufacturing efficiency, process consistency, and operational productivity through specialised machinery and integrated engineering solutions.",
   image: "/images/industries-served/automation.jpg",
    focus: [
      { title: "Automated Production Systems", description: "Define a project scope around the manufacturing process, required sequence, equipment interfaces, and operating conditions.", imageLabel: "Automated production line" },
      { title: "Special Purpose Machines", description: "Explore dedicated machinery concepts for a defined production, assembly, or process requirement.", imageLabel: "Custom automated machinery" },
      { title: "Robotic Automation", description: "Discuss robotic task, part handling, tooling, and integration needs for repetitive operations.", imageLabel: "Industrial robotic arms" },
      { title: "Machine Vision and Inspection", description: "Inspection concepts can be shaped around the agreed criteria, part presentation, and process interfaces.", imageLabel: "Machine vision inspection" },
      { title: "Conveyor and Material Handling Systems", description: "Plan component movement and transfer around the layout and connection points of the production process.", imageLabel: "Automated conveyor system" },
      { title: "Mechanical Design and Integration", description: "Mechanical design work can support equipment concepts and interfaces based on the project requirements.", imageLabel: "Mechanical design and integration" },
    ],
    capabilities: [
      { label: "Industrial Automation", href: "/expertise/industrial-automation" },
      { label: "Robotics", href: "/expertise/industrial-automation/robotics" },
      { label: "Machine Vision", href: "/expertise/industrial-automation/testing-inspection" },
      { label: "Conveyors", href: "/expertise/industrial-automation/material-handling" },
      { label: "Mechanical Design Services", href: "/expertise/engineered-solutions#mechanical-design-services" },
      { label: "Special Purpose Machines", href: "/expertise/engineered-solutions#special-purpose-machines" },
    ],
    gallery: ["Industrial robotic arms", "Automated production line", "Machine vision inspection", "Custom automated machinery"],
  },
  {
    slug: "general-industrial", title: "General Industrial", shortTitle: "General Industrial",
    description: "Providing engineering and manufacturing capabilities for diverse industrial applications, including machinery, fabricated components, and specialised production equipment.",
    imageLabel: "Large industrial manufacturing facility with machinery and production equipment",
    introduction: "General industrial manufacturing involves diverse production processes, machinery, fabricated structures, and specialised equipment. Engineering capabilities support the development of solutions for varied industrial requirements.",
   image: "/images/industries-served/general-industrial.jpg",
    focus: [
      { title: "Industrial Machinery", description: "Review equipment requirements, process needs, and operating interfaces when defining machinery scope.", imageLabel: "Heavy industrial machinery" },
      { title: "Precision Components", description: "Machined component requirements can be discussed against approved drawings and specifications.", imageLabel: "Industrial precision components" },
      { title: "Metal Fabrication", description: "Discuss fabricated component or structure requirements by material, drawing, and intended use.", imageLabel: "Fabricated industrial components" },
      { title: "Custom Equipment", description: "Explore purpose-built equipment concepts around specific production and manufacturing needs.", imageLabel: "Industrial manufacturing equipment" },
      { title: "Manufacturing Support Systems", description: "Fixtures, handling equipment, and automation can be considered against the production workflow.", imageLabel: "Manufacturing support systems" },
    ],
    capabilities: [
      { label: "Precision Component Machining & Fabrication", href: "/expertise/fabrication" },
      { label: "Machining", href: "/expertise/fabrication#machining" },
      { label: "Fabrication", href: "/expertise/fabrication#fabrication" },
      { label: "Industrial Automation", href: "/expertise/industrial-automation" },
      { label: "Fixtures", href: "/expertise/engineered-solutions#fixtures" },
      { label: "Engineered Solutions", href: "/expertise/engineered-solutions" },
    ],
    gallery: ["Industrial manufacturing workshop", "Heavy machinery", "Fabricated industrial components", "Manufacturing equipment"],
  },
  {
    slug: "oil-and-gas", title: "Oil and Gas Industry", shortTitle: "Oil and Gas Industry",
    description: "Supporting industrial equipment and manufacturing requirements for oil and gas applications through engineering, fabrication, and specialised industrial solutions.",
    imageLabel: "Industrial oil and gas processing facility with pipelines and heavy industrial equipment",
    introduction: "The oil and gas industry operates in demanding industrial environments where equipment reliability, engineering precision, and quality manufacturing are essential.",
    image: "/images/industries-served/oil-gas-industries.jpg",
    focus: [
      { title: "Industrial Equipment Manufacturing", description: "Equipment requirements can be reviewed against the intended application, operating conditions, and approved design scope.", imageLabel: "Oil and gas industrial equipment" },
      { title: "Metal Fabrication", description: "Fabrication requirements can be discussed by material, drawings, dimensions, and project specifications.", imageLabel: "Heavy industrial fabrication" },
      { title: "Specialised Machinery", description: "Explore machinery concepts around the specific function and interfaces required by the process.", imageLabel: "Specialised industrial machinery" },
      { title: "Component Manufacturing", description: "Component requirements can be considered against confirmed drawings and manufacturing specifications.", imageLabel: "Industrial component manufacturing" },
      { title: "Industrial Engineering Solutions", description: "Engineering scope can be shaped around the project need and confirmed technical requirements.", imageLabel: "Oil and gas industrial pipelines" },
    ],
    capabilities: [
      { label: "Machining", href: "/expertise/fabrication#machining" },
      { label: "Fabrication", href: "/expertise/fabrication#fabrication" },
      { label: "Precision Component Machining & Fabrication", href: "/expertise/fabrication" },
      { label: "Engineered Solutions", href: "/expertise/engineered-solutions" },
      { label: "Special Purpose Machines", href: "/expertise/engineered-solutions#special-purpose-machines" },
    ],
    gallery: ["Oil and gas processing facility", "Industrial pipelines", "Heavy industrial fabrication", "Industrial equipment"],
    complianceNote: "Project requirements must be reviewed individually. This page does not claim hazardous-area certification, pressure-vessel manufacturing, or specialised oil and gas compliance.",
  },
  {
    slug: "food", title: "Food Industry", shortTitle: "Food Industry",
    description: "Supporting food industry operations through industrial machinery, fabrication, material handling, and automation-related solutions.",
    imageLabel: "Modern food processing and packaging production facility",
    introduction: "Food manufacturing requires efficient processing, reliable equipment, and organised production systems. Engineering and automation solutions can support manufacturing, packaging, and material handling operations.",
    image: "/images/industries-served/food-industry.jpeg",
    focus: [
      { title: "Food Processing Equipment", description: "Equipment requirements can be discussed around process steps, production needs, and approved project specifications.", imageLabel: "Food processing machinery" },
      { title: "Automated Production Systems", description: "Automation concepts can be scoped around the production sequence and relevant equipment interfaces.", imageLabel: "Food automated production line" },
      { title: "Material Handling", description: "Review transfer and movement needs between processing, production, and packaging operations.", imageLabel: "Food manufacturing conveyors" },
      { title: "Packaging Automation", description: "Discuss packaging workflow requirements and potential equipment connections for the defined process.", imageLabel: "Automated packaging line" },
      { title: "Stainless Steel Fabrication", description: "Stainless steel fabrication requirements can be reviewed against material, drawing, and project specifications.", imageLabel: "Stainless steel production equipment" },
      { title: "Inspection Systems", description: "Inspection needs can be scoped around defined criteria, part presentation, and production interfaces.", imageLabel: "Food production inspection systems" },
    ],
    capabilities: [
      { label: "Stainless Steel (SS)", href: "/expertise/fabrication#ss-fabrication" },
      { label: "Industrial Automation", href: "/expertise/industrial-automation" },
      { label: "Conveyors", href: "/expertise/industrial-automation/material-handling" },
      { label: "Machine Vision", href: "/expertise/industrial-automation/testing-inspection" },
      { label: "Mechanical Design Services", href: "/expertise/engineered-solutions#mechanical-design-services" },
    ],
    gallery: ["Food processing machinery", "Stainless steel production equipment", "Automated packaging line", "Food manufacturing conveyors"],
    complianceNote: "Food-grade compliance and hygienic-design certifications are not claimed here; confirm applicable requirements during project scoping.",
  },
  {
    slug: "consumer-appliances", title: "Consumer Appliances", shortTitle: "Consumer Appliances",
    description: "Supporting consumer appliance manufacturing through specialised machinery, precision components, assembly fixtures, and automated production solutions.",
    imageLabel: "Consumer appliance manufacturing assembly line",
    introduction: "Consumer appliance manufacturing involves precision components, repeatable assembly processes, and efficient production systems. Specialised machinery and automation can support these manufacturing requirements.",
      image: "/images/industries-served/consumer-appliances.jpg",
    focus: [
      { title: "Appliance Component Manufacturing", description: "Component requirements can be discussed against approved drawings, material details, and manufacturing specifications.", imageLabel: "Home appliance component production" },
      { title: "Automated Assembly Systems", description: "Explore equipment concepts based on assembly sequence, product handling, and production targets.", imageLabel: "Appliance assembly operations" },
      { title: "Component Inspection", description: "Inspection scope can be defined around agreed component criteria and relevant process interfaces.", imageLabel: "Automated inspection equipment" },
      { title: "Assembly Fixtures", description: "Fixture requirements can be reviewed for positioning, support, and assembly operations.", imageLabel: "Appliance assembly fixture" },
      { title: "Special Purpose Machinery", description: "Discuss purpose-built machinery concepts for a defined assembly or manufacturing requirement.", imageLabel: "Special purpose appliance machinery" },
      { title: "Material Handling Systems", description: "Plan the transfer and movement of components between manufacturing and assembly steps.", imageLabel: "Appliance material handling system" },
    ],
    capabilities: [
      { label: "Precision Component Machining & Fabrication", href: "/expertise/fabrication" },
      { label: "Industrial Automation", href: "/expertise/industrial-automation" },
      { label: "Machine Vision", href: "/expertise/industrial-automation/testing-inspection" },
      { label: "Robotics", href: "/expertise/industrial-automation/robotics" },
      { label: "Fixtures", href: "/expertise/engineered-solutions#fixtures" },
      { label: "Special Purpose Machines", href: "/expertise/engineered-solutions#special-purpose-machines" },
    ],
    gallery: ["Home appliance manufacturing line", "Appliance assembly operations", "Automated inspection equipment", "Component production"],
  },
];

export const industryMenuItems = industries.map(({ slug, title, shortTitle }) => ({
  slug,
  title: shortTitle || title,
  href: `/industries#industry-${slug}`,
}));
