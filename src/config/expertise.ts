export type ExpertiseService = {
  id: string;
  title: string;
  description: string;
  image?: string;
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
      { id: "concept-development", title: "Concept Development & Industrial Design", description: "We develop practical engineering concepts and industrial designs with a strong focus on manufacturing feasibility, production efficiency, and functionality. Our approach considers material selection, manufacturing processes, component integration, and ease of assembly to deliver designs that are optimized for real-world production requirements.",image: "/images/fixtures/industry.jpg" },
      { id: "spm-fixture-design", title: "SPM & Fixture Design", description: "We design and develop Special Purpose Machines (SPMs) and custom fixtures tailored to specific manufacturing requirements. Our solutions focus on improving production efficiency, machining accuracy, repeatability, and process reliability while minimizing manual intervention and optimizing overall manufacturing operations.", image: "/images/fixtures/spm.jpg"},
      { id: "3d-cad-modelling", title: "3D CAD Modelling & 2D Drafting", description: "We provide detailed 3D CAD modelling and 2D engineering drafting to support product development, machine design, and manufacturing processes. Our designs focus on dimensional accuracy, component detailing, assembly visualization, and production-ready drawings to ensure seamless coordination between design and manufacturing.", image: "/images/fixtures/modelling.jpeg"},
      { id: "reverse-engineering", title: "Reverse Engineering", description: "We recreate and optimize existing components, assemblies, and mechanical parts through detailed dimensional analysis and 3D modelling. Our reverse engineering solutions help reproduce obsolete or unavailable components, improve existing designs, and develop accurate CAD models and engineering drawings to support manufacturing, replacement, and product improvement.", image: "/images/fixtures/reverse-eng.png"},
      { id: "legacy-data-migration", title: "Legacy Data Migration", description: "We upgrade existing industrial machinery with modern automation technologies to improve performance, reliability, and production efficiency. Our retrofitting solutions focus on integrating advanced control systems, sensors, drives, and electrical components to extend machine life, reduce downtime, and enhance manufacturing capabilities without requiring complete machine replacement.",image: "/images/fixtures/legacy.png"},
      { id: "technical-consultancy", title: "Technical Consultancy", description: "We provide engineering and technical consultancy to help manufacturers identify challenges, optimize production processes, and implement effective engineering solutions. Our approach focuses on technical feasibility, process improvement, equipment selection, and manufacturing efficiency to support informed decisions and achieve reliable operational outcomes.", image: "/images/fixtures/business-consultant.jpg" },
   
    ],
  },
  {
    slug: "fabrication",
    title: "Precision Component Machining & Fabrication",
    description: "We undertake precision machining and fabrication of industrial components, supporting custom manufacturing requirements through reliable processes and quality workmanship.",
    overview: "We provide precision machining and fabrication services to manufacture industrial components according to specified drawings, dimensions, and functional requirements. Our capabilities cover CNC machining, conventional machining, and metal fabrication to support diverse industrial manufacturing needs.",
    services: [
      { id: "machining", title: "Machining", description: "We provide precision machining services to manufacture components with accurate dimensions and tight tolerances. Our capabilities include CNC turning, CNC milling, drilling, and conventional machining to meet varied component manufacturing requirements.", image: "/images/services/precision_components_machining.jpg" },
      { id: "cnc-turning", title: "CNC Turning", description: "We undertake CNC turning operations to manufacture cylindrical components with precise dimensions and excellent surface finishes. Our processes ensure dimensional accuracy, repeatability, and consistent quality.", image: "/images/services/precision_components_machining.jpg" },
      { id: "cnc-milling-drilling", title: "CNC Milling & Drilling", description: "We provide CNC milling and drilling services to produce complex profiles, precision holes, and machined features. Our processes ensure accurate dimensions, tight tolerances, and consistent component quality.", image: "/images/services/precision_components_machining.jpg" },
      { id: "conventional-machining", title: "Conventional Machining", description: "We undertake conventional machining operations, including turning, milling, drilling, and grinding. Our capabilities support custom component manufacturing, repair work, and precision machining requirements.", image: "/images/services/precision_components_machining.jpg" },
      { id: "ss-fabrication", title: "SS Fabrication", description: "We undertake stainless steel fabrication, including cutting, bending, welding, and assembly. Our processes deliver durable structures and precision-built components for industrial applications.", image: "/images/services/fabrication.jpeg" },
      { id: "mild-steel", title: "MS Fabrication", description: "We undertake mild steel fabrication involving cutting, welding, bending, and assembly to manufacture industrial structures, frames, and custom components.", image: "/images/services/fabrication.jpeg" },
      { id: "aluminium", title: "Aluminium Fabrication", description: "We provide aluminium fabrication services involving cutting, forming, welding, and assembly to produce lightweight, durable components and structures for industrial applications.", image: "/images/services/fabrication.jpeg" },
    ],
  },
  {
    slug: "fixtures",
    title: "Fixtures",
    description: "Explore fixture categories for manufacturing and workholding requirements.",
    overview: "Fixture details can be added when approved project information is available.",
    services: [
      { id: "vmc-fixtures", title: "VMC Fixtures", description: "VMC Fixtures – Precision-engineered fixtures designed to ensure accurate component positioning, secure clamping, and consistent machining operations on Vertical Machining Centres.", image: "/images/automation/vmc.jpg"},
      { id: "cnc-fixtures", title: "CNC Fixtures", description: "CNC Fixtures – Custom-engineered fixtures designed for precise component positioning, secure clamping, and repeatable accuracy in CNC machining operations.",image: "/images/fixtures/fixture.jpg"},
      { id: "welding-fixtures", title: "Welding Fixtures", description: "Welding Fixtures – Precision-engineered fixtures designed to hold and position components securely, ensuring accurate alignment, consistent weld quality, and repeatable production.", image: "/images/fixtures/fixture.jpg"},
      { id: "pneumatic-hydraulic-fixtures", title: "Pneumatic & Hydraulic Fixtures", description: "Pneumatic & Hydraulic Fixtures – Custom-engineered fixtures using pneumatic and hydraulic clamping systems to ensure secure component holding, precise positioning, and efficient production operations.",image: "/images/fixtures/fixture.jpg" },
      { id: "checking-fixtures", title: "Checking Fixtures", description: "Checking Fixtures – Precision-engineered fixtures designed to verify component dimensions, geometry, and tolerances, ensuring consistent quality and accuracy during inspection.",image: "/images/fixtures/fixture.jpg"},
      { id: "workholding-fixtures", title: "Workholding Fixtures", description: "Workholding Fixtures – Custom-designed fixtures that securely hold and position components during machining and manufacturing operations, ensuring stability, accuracy, and repeatability.", image: "/images/fixtures/fixture.jpg" },
    ],
  },
  {
    slug: "automated-machines",
    title: "Industrial Automation",
    description: "Explore our range of industrial machinery and automation capabilities designed to support specialised manufacturing and production operations.",
    overview: "Automation requirements vary by process. Our team can review your application and discuss a suitable equipment approach based on the confirmed operating needs.",
    groups: [
      { title: "Press Machines", serviceIds: ["pneumatic", "hydraulic", "hydro-pneumatic", "heating-cooling-chambers"] },
      { title: "Marking System / Laser Marking System", note: "The following inspection and material-handling capabilities are presented separately as part of the wider automation offering.", serviceIds: ["leak-testing-system", "machine-vision-system", "conveyors", "robotics"] },
    ],
    services: [
      { id: "pneumatic", title: "Pneumatic", description: "Pneumatic press machines utilise compressed air to perform controlled pressing operations in industrial manufacturing processes.", image: "/images/fixtures/pneaumatic.jpg" },
      { id: "hydraulic", title: "Hydraulic", description: "Hydraulic press machines use fluid power to generate pressing force for industrial forming, pressing, and assembly operations.", image: "/images/automation/hydraulic.png" },
     {
  id: "hydro-pneumatic",
  title: "Hydro-Pneumatic",
  description: "Hydro-pneumatic press solutions combine hydraulic force with pneumatic operation to deliver controlled pressing performance for industrial assembly and manufacturing applications.",
  image: "/images/automation/hydro-pneumatic.png"
},
      { id: "heating-cooling-chambers", title: "Heating Chambers & Cooling Chambers", description: "Industrial heating and cooling chambers provide controlled temperature environments for manufacturing and processing requirements.", image: "/images/fixtures/fixture.jpg" },
      { id: "leak-testing-system", title: "Leak Testing System", description: "Leak testing systems help identify leakage in components and assemblies through controlled testing processes.", image: "/images/fixtures/fixture.jpg" },
      { id: "machine-vision-system", title: "Machine Vision System", description: "Machine vision systems use cameras and image processing to inspect components, identify defects, and support automated quality control.", image: "/images/automation/scanner.jpg" },
      { id: "conveyors", title: "Conveyors", description: "Conveyor systems enable the efficient movement and transfer of components and materials between different manufacturing operations.", image: "/images/automation/conveyer.jpg" },
      { id: "robotics", title: "Robotics", description: "Robotic automation supports repetitive industrial operations, improving process consistency and reducing manual intervention.", image: "/images/automation/robots.jpg" },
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
    image: "/images/fixtures/fixure.png",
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
  {
    slug: "assembly-fastening",
    title: "Assembly & Fastening Systems",
    description: "Information for this system group can be added when approved project details are available.",
    items: [
      { slug: "screwing-operation-application", title: "Screwing Operation Application" },
      { slug: "riveting-operation-application", title: "Riveting Operation Application" },
    ],
  },
  {
    slug: "customised-machining-units",
    title: "Customised Machining Units",
    description: "Information for this system group can be added when approved project details are available.",
    items: [
      { slug: "drilling-system", title: "Drilling System" },
      { slug: "tapping-system", title: "Tapping System" },
      { slug: "debugging-system", title: "Debugging System" },
    ],
  },
  {
    slug: "marking-traceability",
    title: "Marking & Traceability Systems",
    description: "Information for this system group can be added when approved project details are available.",
    items: [
      { slug: "dot-marking", title: "Dot Marking" },
      { slug: "laser-marking", title: "Laser Marking" },
      { slug: "label-printing", title: "Label Printing" },
      { slug: "inkjet-printing", title: "Inkjet Printing" },
    ],
  },
  {
    slug: "testing-inspection",
    title: "Testing & Inspection Systems",
    description: "Information for this system group can be added when approved project details are available.",
    items: [
      { slug: "utm", title: "UTM" },
      { slug: "hardness-testing-machine", title: "Hardness Testing Machine" },
      { slug: "tensile-compression-system", title: "Tensile & Compression System" },
      { slug: "machine-vision-system", title: "Machine Vision System" },
    ],
  },
  {
    slug: "robotics",
    title: "Robotics",
    description: "Information for this system group can be added when approved project details are available.",
    items: [
      { slug: "cartesian-robots", title: "Cartesian Robots" },
      { slug: "cylindrical-robots", title: "Cylindrical Robots" },
      { slug: "scara-robots", title: "SCARA Robots" },
    ],
  },
  {
    slug: "material-handling",
    title: "Material Handling Systems",
    description: "Information for this system group can be added when approved project details are available.",
    items: [
      { slug: "conveyors", title: "Conveyors" },
      { slug: "pick-place-system", title: "Pick & Place Systems" },
      { slug: "part-feeding-systems", title: "Part Feeding Systems" },
      { slug: "part-collection-sorting-systems", title: "Part Collection & Sorting Systems" },
    ],
  },
  {
    slug: "eol-systems",
    title: "End-of-Line (EOL) Systems",
    description: "Information for this system group can be added when approved project details are available.",
    items: [
      { slug: "product-sorting-rejection-system", title: "Product Sorting & Rejection Systems" },
      { slug: "electrical-testing-system", title: "Electrical Testing Systems" },
      { slug: "final-assembly-stations", title: "Final Assembly Stations" },
      { slug: "defect-detection-systems", title: "Defect Detection Systems" },
    ],
  },
  {
    slug: "other-customised-solutions",
    title: "Other Customised Solutions",
    description: "Information for this solution group can be added when approved project details are available.",
    items: [
      { slug: "annealing-chamber", title: "Annealing Chamber" },
      { slug: "heating-chamber-cooling-chamber", title: "Heating Chamber & Cooling Chamber" },
      { slug: "pick-to-light-system", title: "Pick-to-Light Systems" },
      { slug: "cut-to-length-applications", title: "Cut-to-Length Applications" },
    ],
  },
];

