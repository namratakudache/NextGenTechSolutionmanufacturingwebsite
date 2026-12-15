export type ExpertiseService = {
  id: string;
  title: string;
  description: string;
  imageLabel: string;
  applications?: string;
  technical?: string;
};

export type ExpertiseCategory = {
  slug: string;
  title: string;
  description: string;
  overview: string;
  services: ExpertiseService[];
  groups?: { title: string; note?: string; serviceIds: string[] }[];
};

const placeholder = "Details can be added here when verified project information is available.";

export const expertiseCategories: ExpertiseCategory[] = [
  {
    slug: "machining-services",
    title: "Machining Services",
    description: "Explore our machining capabilities and manufacturing expertise for industrial component requirements.",
    overview: "Share your drawing, specification, or component requirements with our team. Capability details can be added here as confirmed information becomes available.",
    services: [{
      id: "m-grade-1",
      title: "M Grade 1",
      description: "Information about M Grade 1 will be provided against the relevant project requirements. The terminology is preserved as supplied; no material, process, or technical meaning is assumed here.",
      imageLabel: "M Grade 1 capability image",
      applications: placeholder,
      technical: "Technical information for M Grade 1 — add verified specifications here.",
    }],
  },
  {
    slug: "fabrication",
    title: "Fabrication",
    description: "Explore our fabrication capabilities across different materials, supporting customised industrial manufacturing requirements.",
    overview: "Fabrication work can be planned around approved drawings, material requirements, and the intended operating environment. Contact us to discuss the details of your project.",
    services: [
      { id: "ss-fabrication", title: "SS Fabrication", description: "We provide stainless steel fabrication solutions for industrial requirements, focusing on precision, durability, and quality workmanship.", imageLabel: "Stainless steel industrial fabrication and welding", applications: placeholder, technical: "Material grades, thicknesses, finishing, and process details — add verified specifications here." },
      { id: "mild-steel", title: "Mild Steel", description: "Our mild steel fabrication capabilities support the manufacturing of robust industrial components and structures designed for functional requirements.", imageLabel: "Mild steel welding, cutting, and fabricated industrial structures", applications: placeholder, technical: "Material dimensions, tolerances, coatings, and process details — add verified specifications here." },
      { id: "aluminium", title: "Aluminium", description: "Our aluminium fabrication capabilities support industrial applications requiring lightweight and durable fabricated components.", imageLabel: "Aluminium fabrication, profiles, and finished components", applications: placeholder, technical: "Alloy, dimensions, finishing, and process details — add verified specifications here." },
    ],
  },
  {
    slug: "automated-machines",
    title: "Automated Machines",
    description: "Explore our range of industrial machinery and automation capabilities designed to support specialised manufacturing and production operations.",
    overview: "Automation requirements vary by process. Our team can review your application and discuss a suitable equipment approach based on the confirmed operating needs.",
    groups: [
      { title: "Press Machines", serviceIds: ["pneumatic", "hydraulic", "bearing", "heating-cooling-chambers"] },
      { title: "Marking System / Laser Marking System", note: "The following inspection and material-handling capabilities are presented separately as part of the wider automation offering.", serviceIds: ["leak-testing-system", "machine-vision-system", "conveyors", "robotics"] },
    ],
    services: [
      { id: "pneumatic", title: "Pneumatic", description: "Pneumatic press machines utilise compressed air to perform controlled pressing operations in industrial manufacturing processes.", imageLabel: "Industrial pneumatic press machine", applications: placeholder, technical: "Force, stroke, controls, and operating details — add verified specifications here." },
      { id: "hydraulic", title: "Hydraulic", description: "Hydraulic press machines use fluid power to generate pressing force for industrial forming, pressing, and assembly operations.", imageLabel: "Industrial hydraulic press machine", applications: placeholder, technical: "Force, stroke, controls, and operating details — add verified specifications here." },
      { id: "bearing", title: "Bearing", description: "Specialised bearing press solutions support the controlled fitting and assembly of bearings in mechanical components.", imageLabel: "Industrial bearing press-fitting machine", applications: placeholder, technical: "Component range, tooling, controls, and operating details — add verified specifications here." },
      { id: "heating-cooling-chambers", title: "Heating Chambers & Cooling Chambers", description: "Industrial heating and cooling chambers provide controlled temperature environments for manufacturing and processing requirements.", imageLabel: "Industrial heating chamber or cooling chamber", applications: placeholder, technical: "Temperature range, chamber dimensions, and control details — add verified specifications here." },
      { id: "leak-testing-system", title: "Leak Testing System", description: "Leak testing systems help identify leakage in components and assemblies through controlled testing processes.", imageLabel: "Automated industrial leak testing station", applications: placeholder, technical: "Test method, pressure range, and measurement details — add verified specifications here." },
      { id: "machine-vision-system", title: "Machine Vision System", description: "Machine vision systems use cameras and image processing to inspect components, identify defects, and support automated quality control.", imageLabel: "Industrial camera-based inspection system", applications: placeholder, technical: "Inspection criteria, camera setup, and integration details — add verified specifications here." },
      { id: "conveyors", title: "Conveyors", description: "Conveyor systems enable the efficient movement and transfer of components and materials between different manufacturing operations.", imageLabel: "Industrial automated conveyor system", applications: placeholder, technical: "Layout, load, speed, and interface details — add verified specifications here." },
      { id: "robotics", title: "Robotics", description: "Robotic automation supports repetitive industrial operations, improving process consistency and reducing manual intervention.", imageLabel: "Industrial robotic arm in a manufacturing facility", applications: placeholder, technical: "Robot payload, reach, tooling, and integration details — add verified specifications here." },
    ],
  },
  {
    slug: "engineered-solutions",
    title: "Engineered Solutions for Factory Automation",
    description: "Engineering-led solutions supporting machinery design, specialised equipment development, and customised factory automation.",
    overview: "Engineering services can connect design intent with the requirements of a manufacturing process. Project scope and technical details should be confirmed for each application.",
    services: [
      { id: "mechanical-design-services", title: "Mechanical Design Services", description: "Mechanical design support shaped around the requirements and constraints of your project.", imageLabel: "Mechanical design and engineering workspace", applications: placeholder, technical: placeholder },
      { id: "machinery-design", title: "Machinery & Automated System Design", description: "Machinery and automated system design developed around a defined manufacturing requirement.", imageLabel: "Machinery and automated system design", applications: placeholder, technical: placeholder },
      { id: "special-purpose-machines", title: "Special Purpose Machines (SPM)", description: "Special purpose machine concepts for dedicated production, assembly, or process requirements.", imageLabel: "Special purpose industrial machine", applications: placeholder, technical: placeholder },
      { id: "machining-fabrication", title: "Machining and Fabrication", description: "Machining and fabrication capabilities coordinated to support a project’s agreed scope.", imageLabel: "Machining and fabrication work", applications: placeholder, technical: placeholder },
      { id: "fixtures", title: "Fixtures", description: "Fixtures designed to support manufacturing, positioning, and assembly requirements.", imageLabel: "Industrial manufacturing fixture", applications: placeholder, technical: placeholder },
    ],
  },
];

export const capabilityCards = [
  { slug: "machining-services", number: "01", title: "Machining Services", description: "Precision machining capabilities supporting industrial manufacturing and component requirements.", image: "Precision machining capability" },
  { slug: "fabrication", number: "02", title: "Fabrication", description: "Fabrication solutions across stainless steel, mild steel, and aluminium.", image: "Industrial fabrication capability" },
  { slug: "automated-machines", number: "03", title: "Automated Machines", description: "Industrial machinery and automation systems designed for specialised manufacturing operations.", image: "Industrial automation machinery" },
  { slug: "engineered-solutions", number: "04", title: "Engineered Solutions for Factory Automation", description: "Mechanical design, special purpose machinery, and customised engineering solutions.", image: "Factory automation engineering" },
];
