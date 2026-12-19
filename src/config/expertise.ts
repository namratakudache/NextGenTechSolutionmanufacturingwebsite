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

export type ExpertiseSubcategory = {
  slug: string;
  title: string;
  description: string;
  items: { slug: string; title: string }[];
};

export type CapabilityCard = {
  slug: string;
  number: string;
  title: string;
  description: string;
  image: string;
};

const placeholder = "Details can be added here when verified project information is available.";

export const expertiseCategories: ExpertiseCategory[] = [
  {
    slug: "machining-services",
    title: "Design Services & Technical Consultancy",
    description: "Explore our machining capabilities and manufacturing expertise for industrial component requirements.",
    overview: "Share your drawing, specification, or component requirements with our team. Capability details can be added here as confirmed information becomes available.",
    services: [
      { id: "concept-development", title: "Concept Development & Industrial Design", description: placeholder, imageLabel: "Concept development and industrial design" },
      { id: "spm-fixture-design", title: "SPM & Fixture Design", description: placeholder, imageLabel: "SPM and fixture design" },
      { id: "3d-cad-modelling", title: "3D CAD Modelling & 2D Drafting", description: placeholder, imageLabel: "CAD modelling and technical drafting" },
      { id: "reverse-engineering", title: "Reverse Engineering", description: placeholder, imageLabel: "Reverse engineering" },
      { id: "legacy-data-migration", title: "Legacy Data Migration", description: placeholder, imageLabel: "Legacy data migration" },
      { id: "technical-consultancy", title: "Technical Consultancy", description: placeholder, imageLabel: "Technical consultancy" },
   
    ],
  },
  {
    slug: "fabrication",
    title: "Precision Component Machining & Fabrication",
    description: "Explore our fabrication capabilities across different materials, supporting customised industrial manufacturing requirements.",
    overview: "Fabrication work can be planned around approved drawings, material requirements, and the intended operating environment. Contact us to discuss the details of your project.",
    services: [
      { id: "machining", title: "Machining", description: placeholder, imageLabel: "Precision component machining" },
      { id: "cnc-turning", title: "CNC Turning", description: placeholder, imageLabel: "CNC turning" },
      { id: "cnc-milling-drilling", title: "CNC Milling & Drilling", description: placeholder, imageLabel: "CNC milling and drilling" },
      { id: "conventional-machining", title: "Conventional Machining", description: placeholder, imageLabel: "Conventional machining" },
      { id: "ss-fabrication", title: "SS Fabrication", description: "We provide stainless steel fabrication solutions for industrial requirements, focusing on precision, durability, and quality workmanship.", imageLabel: "Stainless steel industrial fabrication and welding", applications: placeholder, technical: "Material grades, thicknesses, finishing, and process details — add verified specifications here." },
      { id: "mild-steel", title: "Mild Steel", description: "Our mild steel fabrication capabilities support the manufacturing of robust industrial components and structures designed for functional requirements.", imageLabel: "Mild steel welding, cutting, and fabricated industrial structures", applications: placeholder, technical: "Material dimensions, tolerances, coatings, and process details — add verified specifications here." },
      { id: "aluminium", title: "Aluminium", description: "Our aluminium fabrication capabilities support industrial applications requiring lightweight and durable fabricated components.", imageLabel: "Aluminium fabrication, profiles, and finished components", applications: placeholder, technical: "Alloy, dimensions, finishing, and process details — add verified specifications here." },
    ],
  },
  {
    slug: "fixtures",
    title: "Fixtures",
    description: "Explore fixture categories for manufacturing and workholding requirements.",
    overview: "Fixture details can be added when approved project information is available.",
    services: [
      { id: "vmc-fixtures", title: "VMC Fixtures", description: placeholder, imageLabel: "VMC fixture" },
      { id: "cnc-fixtures", title: "CNC Fixtures", description: placeholder, imageLabel: "CNC fixture" },
      { id: "welding-fixtures", title: "Welding Fixtures", description: placeholder, imageLabel: "Welding fixture" },
      { id: "pneumatic-hydraulic-fixtures", title: "Pneumatic & Hydraulic Fixtures", description: placeholder, imageLabel: "Pneumatic and hydraulic fixture" },
      { id: "checking-fixtures", title: "Checking Fixtures", description: placeholder, imageLabel: "Checking fixture" },
      { id: "workholding-fixtures", title: "Workholding Fixtures", description: placeholder, imageLabel: "Workholding fixture" },
    ],
  },
  {
    slug: "automated-machines",
    title: "Industrial Automation",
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
    description: "Engineering-led solutions supporting Machinery design, Fixture design, Customised factory automation,Reverse Engineering.",
    overview: "Engineering services can connect design intent with the requirements of a manufacturing process.",
    services: [
      { id: "mechanical-design-services", title: "Mechanical Design Services", description: "Mechanical design support shaped around the requirements and constraints of your project.", imageLabel: "Mechanical design and engineering workspace", applications: placeholder, technical: placeholder },
      { id: "machinery-design", title: "Machinery & Automated System Design (SPM)", description: "Machinery and automated system design developed around a defined manufacturing requirement.", imageLabel: "Machinery and automated system design", applications: placeholder, technical: placeholder },
      { id: "machining-fabrication", title: "Machining and Fabrication", description: "Machining and fabrication capabilities coordinated to support a project’s agreed scope.", imageLabel: "Machining and fabrication work", applications: placeholder, technical: placeholder },
      { id: "fixtures", title: "Fixtures", description: "Fixtures designed to support manufacturing, positioning, and assembly requirements.", imageLabel: "Industrial manufacturing fixture", applications: placeholder, technical: placeholder },
    ],
  },
];

export const capabilityCards: CapabilityCard[] = [
  {
    slug: "machining-services",
    number: "01",
    title: "Design Services & Technical Consultancy",
    description:
      "Comprehensive engineering design and technical consultancy, including concept development, industrial design, 3D CAD modelling, 2D drafting, reverse engineering, and customised engineering support.",
    image: "/images/services/design&customEngineering.jpg",
  },
  {
    slug: "automated-machines",
    number: "02",
    title: "Industrial Automation",
    description:
      "Advanced industrial automation solutions, including assembly and fastening systems, customised machining units, marking and traceability systems, testing and inspection systems, robotics, material handling, and end-of-line automation.",
    image: "/images/services/industrial_automation.jpg",
  },
  {
    slug: "fixtures",
    number: "03",
    title: "Fixtures",
    description:
      "Precision-engineered VMC, CNC, welding, pneumatic, hydraulic, checking, and workholding fixtures designed to ensure accuracy, repeatability, and reliability in manufacturing processes.",
    image: "/images/services/fixtures.jpg",
  },
  {
    slug: "fabrication",
    number: "04",
    title: "Precision Component Machining & Fabrication",
    description:
      "High-precision component manufacturing through CNC turning, CNC milling, drilling, conventional machining, and custom fabrication in stainless steel, mild steel, and aluminium.",
    image: "/images/services/fabrication.jpeg",
  },
];
export const industrialAutomationSubcategories: ExpertiseSubcategory[] = [
  { slug: "assembly-fastening", title: "Assembly & Fastening Systems", description: "Information for this system group can be added when approved project details are available.", items: [
    { slug: "screwing-operation-application", title: "Screwing Operation Application" }, { slug: "riveting-operation-application", title: "Riveting Operation Application" },
  ] },
  { slug: "customised-machining-units", title: "Customised Machining Units", description: "Information for this system group can be added when approved project details are available.", items: [
    { slug: "drilling-system", title: "Drilling System" }, { slug: "tapping-system", title: "Tapping System" }, { slug: "debugging-system", title: "Debugging System" },
  ] },
  { slug: "marking-traceability", title: "Marking & Traceability Systems", description: "Information for this system group can be added when approved project details are available.", items: [
    { slug: "dot-marking", title: "Dot Marking" }, { slug: "laser-marking", title: "Laser Marking" }, { slug: "label-printing", title: "Label Printing" }, { slug: "inkjet-printing", title: "Inkjet Printing" },
  ] },
  { slug: "testing-inspection", title: "Testing & Inspection Systems", description: "Information for this system group can be added when approved project details are available.", items: [
    { slug: "utm", title: "UTM" }, { slug: "hardness-testing-machine", title: "Hardness Testing Machine" }, { slug: "tensile-compression-system", title: "Tensile and Compression System" }, { slug: "machine-vision-system", title: "Machine Vision System" },
  ] },
  { slug: "robotics", title: "Robotics", description: "Information for this system group can be added when approved project details are available.", items: [
    { slug: "cartesian-robots", title: "Cartesian Robots" }, { slug: "cylindrical-robots", title: "Cylindrical Robots" }, { slug: "scara-robots", title: "SCARA Robots" },
  ] },
  { slug: "material-handling", title: "Material Handling Systems", description: "Information for this system group can be added when approved project details are available.", items: [
    { slug: "conveyors", title: "Conveyors" }, { slug: "pick-place-system", title: "Pick & Place System" }, { slug: "part-feeding-systems", title: "Part Feeding Systems" }, { slug: "part-collection-sorting-systems", title: "Part Collection & Sorting Systems" },
  ] },
  { slug: "eol-systems", title: "End-of-Line (EOL) Systems", description: "Information for this system group can be added when approved project details are available.", items: [
    { slug: "product-sorting-rejection-system", title: "Product Sorting & Rejection System" }, { slug: "electrical-testing-system", title: "Electrical Testing System" }, { slug: "final-assembly-stations", title: "Final Assembly Stations" }, { slug: "defect-detection-systems", title: "Defect Detection Systems" },
  ] },
  { slug: "other-customised-solutions", title: "Other Customised Solutions", description: "Information for this solution group can be added when approved project details are available.", items: [
    { slug: "annealing-chamber", title: "Annealing Chamber" }, { slug: "heating-chamber-cooling-chamber", title: "Heating Chamber & Cooling Chamber" }, { slug: "pick-to-light-system", title: "Pick-to-Light System" }, { slug: "cut-to-length-applications", title: "Cut-to-Length Applications" },
  ] },
];
