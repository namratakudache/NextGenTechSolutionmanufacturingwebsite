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
  items: { slug: string; title: string; description: string; image: string }[];
};

export type PressMachineSubcategory = {
  slug: string;
  title: string;
  description: string;
  workingPrinciple: string;
  applications: string;
  capabilities: string;
  image: string;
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
    description: "Our Precision Component Machining & Fabrication capability brings together two distinct service areas: machining operations and metal fabrication. Each is planned around component drawings, material requirements, and the intended manufacturing process.",
    overview: "Machining covers CNC turning, CNC milling and drilling, and conventional machining. Fabrication covers stainless steel, mild steel, and aluminium work. These are separate capability groups, each supporting component and assembly requirements defined by customer drawings and specifications.",
    groups: [
      { title: "Machining", note: "Precision component production through CNC and conventional machining operations.", serviceIds: ["cnc-turning", "cnc-milling-drilling", "conventional-machining"] },
      { title: "Fabrication", note: "Metal fabrication capabilities across stainless steel, mild steel, and aluminium.", serviceIds: ["ss-fabrication", "mild-steel", "aluminium"] },
    ],
    services: [
      { id: "cnc-turning", title: "CNC Turning", description: "CNC turning produces cylindrical components and turned features from specified drawings. Workholding, machining operations, and inspection requirements are considered to support dimensional consistency across the defined part scope.", image: "/images/services/precision_components_machining.jpg", applications: "Turned components, shafts, bushes, and other rotational parts defined by customer drawings." },
      { id: "cnc-milling-drilling", title: "CNC Milling & Drilling", description: "CNC milling and drilling produce profiles, faces, holes, and other machined features from component drawings. Operations are planned around the part geometry, workholding, and required feature relationships.", image: "/images/services/precision_components_machining.jpg", applications: "Machined components requiring milled surfaces, profiles, drilled holes, or combinations of these features." },
      { id: "conventional-machining", title: "Conventional Machining", description: "Conventional machining supports component manufacture and machining requirements using turning, milling, drilling, and related machine-tool operations selected for the job.", image: "/images/services/precision_components_machining.jpg", applications: "Custom component work, individual machining operations, and drawing-based requirements suited to conventional processes." },
      { id: "ss-fabrication", title: "Stainless Steel (SS)", description: "Stainless steel fabrication includes cutting, forming, welding, and assembly of components and structures according to supplied drawings and application requirements.", image: "/images/services/fabrication.jpeg", applications: "Fabricated stainless steel components, frames, and assemblies defined by project drawings." },
      { id: "mild-steel", title: "Mild Steel (MS)", description: "Mild steel fabrication covers cutting, forming, welding, and assembly for components and structures specified for industrial use.", image: "/images/services/fabrication.jpeg", applications: "Mild steel structures, frames, brackets, and fabricated assemblies based on customer requirements." },
      { id: "aluminium", title: "Aluminium", description: "Aluminium fabrication includes cutting, forming, joining, and assembly of components and structures, with process choices based on the material and drawing requirements.", image: "/images/services/fabrication.jpeg", applications: "Aluminium components and assemblies designed around specified dimensions and functional requirements." },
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
    slug: "press-machines",
    number: "01",
    title: "Press Machines",
    description:
      "Industrial hydraulic, pneumatic, and hydro-pneumatic press systems for controlled forming, joining, and assembly operations, configured around the component and manufacturing process.",
    image: "/images/automation/hydraulic.png",
  },
  {
    slug: "machining-services",
    number: "02",
    title: "Design Services & Technical Consultancy",
    description:
      "Comprehensive engineering design and technical consultancy, including concept development, industrial design, 3D CAD modelling, 2D drafting, reverse engineering, and customised engineering support.",
    image: "/images/services/design&customEngineering.jpg",
  },
  {
    slug: "industrial-automation",
    number: "03",
    title: "Industrial Automation",
    description:
      "Advanced industrial automation solutions, including assembly and fastening systems, customised machining units, marking and traceability systems, testing and inspection systems, robotics, material handling, and end-of-line automation.",
    image: "/images/services/industrial_automation.jpg",
  },
  {
    slug: "fixtures",
    number: "04",
    title: "Fixtures",
    description:
      "Precision-engineered VMC, CNC, welding, pneumatic, hydraulic, checking, and workholding fixtures designed to ensure accuracy, repeatability, and reliability in manufacturing processes.",
    image: "/images/fixtures/fixure.png",
  },
  {
    slug: "fabrication",
    number: "05",
    title: "Precision Component Machining & Fabrication",
    description:
      "Two distinct capability areas: Machining through CNC turning, CNC milling and drilling, and conventional machining; and Fabrication in stainless steel, mild steel, and aluminium.",
    image: "/images/services/fabrication.jpeg",
  },
];

export const pressMachineSubcategories: PressMachineSubcategory[] = [
  {
    slug: "hydraulic-press-machines",
    title: "Hydraulic Press Machines",
    description: "Hydraulic press machines use fluid power to move a ram and apply pressing force to a workpiece. The press structure, tooling, and controls are selected around the operation and component requirements.",
    workingPrinciple: "A hydraulic power unit supplies pressurised fluid to a cylinder. Fluid acting on the piston moves the ram through the working stroke; the tooling transfers that movement to the part. The return stroke is controlled by the hydraulic circuit.",
    applications: "Hydraulic presses can support forming, pressing, component insertion, straightening, and assembly operations where the process calls for a fluid-powered press arrangement.",
    capabilities: "Engineering can address the press frame, ram and tooling arrangement, workholding, hydraulic power and control interfaces, and operator access around the defined manufacturing task.",
    image: "/images/automation/hydraulic.png",
  },
  {
    slug: "pneumatic-press-machines",
    title: "Pneumatic Press Machines",
    description: "Pneumatic press machines use compressed air to actuate a cylinder and move a pressing tool. They provide a direct, air-powered approach for defined assembly and pressing tasks.",
    workingPrinciple: "Compressed air is directed through a control circuit to a pneumatic cylinder. The cylinder extends the ram to perform the operation, then retracts it when the circuit changes state. The process arrangement is matched to the workpiece and required operation.",
    applications: "Pneumatic presses are used for operations such as component insertion, light forming, crimping, riveting, and other workstation pressing tasks where pneumatic actuation suits the process.",
    capabilities: "Engineering can configure the frame, cylinder and press tooling, part location, pneumatic circuit, controls, and guarding interfaces to suit the work sequence and production workstation.",
    image: "/images/automation/pneumatic.png",
  },
  {
    slug: "hydro-pneumatic-press-machines",
    title: "Hydro-Pneumatic Press Machines",
    description: "Hydro-pneumatic press machines combine compressed-air actuation with hydraulic force generation. This arrangement supports controlled pressing operations where the process benefits from an air-driven system with a hydraulic working stage.",
    workingPrinciple: "Compressed air drives a pneumatic section of the system, which acts through a hydraulic intensifier or oil circuit to produce the press working stroke. The resulting motion applies force through the ram and application tooling; system layout depends on the specified process.",
    applications: "Hydro-pneumatic presses can be applied to assembly, insertion, staking, riveting, and other joining or pressing operations defined by the part and process.",
    capabilities: "Engineering can coordinate the frame, press head, intensifier and fluid circuit, tooling, part location, and control interfaces around the intended operation and workstation integration.",
    image: "/images/automation/hydro-pneumatic.png",
  },
];

export const industrialAutomationSubcategories: ExpertiseSubcategory[] = [
  {
  slug: "press-machines",
  title: "Press Machines",
  description: "We design and develop customised press machines for industrial pressing, fitting, joining, and assembly operations. Our solutions include hydraulic, pneumatic, and hydro-pneumatic press systems engineered to meet specific force, stroke, accuracy, and production requirements.",
  items: [
    {
      slug: "hydraulic-press-machines",
      title: "Hydraulic Press Machines",
      description: "Hydraulic press machines are designed for applications requiring controlled pressing force, consistent operation, and reliable performance. These machines can be customised for component fitting, pressing, forming, and assembly operations.",
      image: "/images/automation/hydraulic-press.jpg"
    },
    {
      slug: "pneumatic-press-machines",
      title: "Pneumatic Press Machines",
      description: "Pneumatic press machines use compressed air to perform controlled pressing and assembly operations. They are suitable for applications requiring quick actuation, repeatable performance, and efficient operation in production environments.",
      image: "/images/automation/pneumatic-press.jpg"
    },
    {
      slug: "hydro-pneumatic-press-machines",
      title: "Hydro-Pneumatic Press Machines",
      description: "Hydro-pneumatic press machines combine pneumatic actuation with hydraulic force multiplication to deliver controlled pressing force and efficient operation. They are suitable for precision fitting, component assembly, and other specialised industrial pressing applications.",
      image: "/images/automation/hydro-pneumatic-press.jpg"
    },
  ],
},
  {
    slug: "assembly-fastening",
    title: "Assembly & Fastening Systems",
    description: "We develop customised assembly and fastening automation around the sequence, access, and process needs of a manufacturing operation. Solutions can support controlled joining steps and integration with the surrounding workstation or production flow.",
    items: [
      { slug: "screwing-operation-application", title: "Screwing Operation Application", description: "Automated or assisted screwdriving arrangements can be configured to present, locate, and fasten components in a defined assembly sequence.", image: "/images/automation/screwing-operation.jpg" },
      { slug: "riveting-operation-application", title: "Riveting Operation Application", description: "Riveting workstations support repeatable joining of components, with tooling and part location arranged around the application and access requirements.", image: "/images/automation/riveting-operation.jpg" },
    ],
  },
  {
    slug: "customised-machining-units",
    title: "Customised Machining Units",
    description: "Customised machining units are developed around component geometry, operation sequence, workholding, and the manufacturing process to be performed. The equipment concept can bring dedicated machining steps into a purpose-built unit.",
    items: [
      { slug: "drilling-system", title: "Drilling System", description: "Dedicated drilling arrangements position and support a component while producing specified hole features as part of a manufacturing process.", image: "/images/automation/drilling-system.jpg" },
      { slug: "tapping-system", title: "Tapping System", description: "Tapping systems provide a purpose-built approach to forming internal threads, with component location and operation sequencing defined for the application.", image: "/images/automation/tapping-system.jpg" },
      { slug: "debugging-system", title: "Debugging System", description: "Debugging systems provide a dedicated station for carrying out the specified debugging operation within a manufacturing workflow.", image: "/images/automation/debugging-system.jpg" },
    ],
  },
  {
    slug: "marking-traceability",
    title: "Marking & Traceability Systems",
    description: "Industrial marking and identification solutions apply readable product information to parts, labels, or packaging. The marking approach is selected around the information, surface, and process requirements of the application.",
    items: [
      { slug: "dot-marking", title: "Dot Marking", description: "Dot marking creates a permanent series of indented characters or codes on a component for identification and traceability.", image: "/images/automation/dot-marking.jpg" },
      { slug: "laser-marking", title: "Laser Marking", description: "Laser marking applies product information directly to a suitable surface, supporting clear identification within manufacturing and handling processes.", image: "/images/automation/laser-marking.jpg" },
      { slug: "label-printing", title: "Label Printing", description: "Label printing systems produce identification labels for application to components, containers, or finished products.", image: "/images/automation/label-printing.jpg" },
      { slug: "inkjet-printing", title: "Inkjet Printing", description: "Inkjet systems print variable information onto compatible products or packaging as part of a production or identification process.", image: "/images/automation/inkjet-printing.jpg" },
    ],
  },
  {
    slug: "testing-inspection",
    title: "Testing & Inspection Systems",
    description: "Testing and inspection systems help assess product characteristics against defined checks. System concepts can combine appropriate measurement, test equipment, fixtures, and result handling for the process.",
    items: [
      { slug: "utm", title: "UTM", description: "Universal testing machine applications evaluate material or component response under tensile, compression, or other configured test modes.", image: "/images/automation/utm.jpg" },
      { slug: "hardness-testing-machine", title: "Hardness Testing Machine", description: "Hardness testing equipment supports repeatable assessment of material surface resistance using a method suited to the component and inspection requirement.", image: "/images/automation/hardness-testing.jpg" },
      { slug: "tensile-compression-system", title: "Tensile & Compression System", description: "Tensile and compression systems apply controlled loading to assess component or material behaviour under the required test conditions.", image: "/images/automation/tensile-compression.jpg" },
      { slug: "machine-vision-system", title: "Machine Vision System", description: "Machine vision uses cameras and image processing to inspect features, guide automated operations, or support product verification.", image: "/images/automation/machine-vision.jpg" },
    ],
  },
  {
    slug: "robotics",
    title: "Robotics",
    description: "Robotic automation can be configured for manufacturing tasks such as positioning, assembly, and material handling. Robot form and end tooling are considered in relation to the work area and required motion.",
    items: [
      { slug: "cartesian-robots", title: "Cartesian Robots", description: "Cartesian robots move along linear axes and can support tasks such as transfer, positioning, and pick-and-place within a defined work envelope.", image: "/images/automation/robots.jpg" },
      { slug: "cylindrical-robots", title: "Cylindrical Robots", description: "Cylindrical robots use rotary and linear motion to reach positions around a central axis for handling and process tasks.", image: "/images/automation/cylindrical-robot.jpg" },
      { slug: "scara-robots", title: "SCARA Robots", description: "SCARA robots provide planar articulated motion for tasks including component handling and assembly, subject to the application layout.", image: "/images/automation/scara-robot.jpg" },
    ],
  },
  {
    slug: "material-handling",
    title: "Material Handling Systems",
    description: "Material handling solutions support the movement, feeding, positioning, collection, and sorting of components across manufacturing operations. Equipment can be arranged around part presentation and process flow.",
    items: [
      { slug: "conveyors", title: "Conveyors", description: "Conveyors transfer components or materials between process locations and can be configured to suit the required production flow.", image: "/images/automation/conveyer.jpg" },
      { slug: "pick-place-system", title: "Pick & Place Systems", description: "Pick-and-place systems transfer components between defined locations, supporting loading, unloading, and inter-operation handling.", image: "/images/automation/pick-place-system.jpg" },
      { slug: "part-feeding-systems", title: "Part Feeding Systems", description: "Part feeding systems present components in an orderly and accessible manner for downstream assembly or processing operations.", image: "/images/automation/part-feeding-system.jpg" },
      { slug: "part-collection-sorting-systems", title: "Part Collection & Sorting Systems", description: "Collection and sorting systems gather parts and direct them into groups or destinations according to the defined process flow.", image: "/images/automation/part-collection-sorting.jpg" },
    ],
  },
  {
    slug: "eol-systems",
    title: "End-of-Line (EOL) Systems",
    description: "End-of-line systems support final manufacturing operations, inspection, testing, and product handling before items move to the next stage. Equipment is arranged to suit the required checks and disposition flow.",
    items: [
      { slug: "product-sorting-rejection-system", title: "Product Sorting & Rejection Systems", description: "Sorting and rejection systems separate products according to inspection outcomes or other defined process criteria.", image: "/images/automation/product-sorting-rejection.jpg" },
      { slug: "electrical-testing-system", title: "Electrical Testing Systems", description: "Electrical testing systems connect products to suitable test equipment to check specified electrical characteristics during final processing.", image: "/images/automation/electrical-testing.jpg" },
      { slug: "final-assembly-stations", title: "Final Assembly Stations", description: "Final assembly stations bring together the tooling, workholding, and process steps required to complete a product assembly.", image: "/images/automation/final-assembly-station.jpg" },
      { slug: "defect-detection-systems", title: "Defect Detection Systems", description: "Defect detection systems inspect defined product features and help identify items that require review or rejection.", image: "/images/automation/defect-detection.jpg" },
    ],
  },
  {
    slug: "other-customised-solutions",
    title: "Other Customised Solutions",
    description: "We develop specialised engineering and automation solutions around specific industrial process requirements. The equipment concept is shaped by the operation, component, and interfaces involved.",
    items: [
      { slug: "annealing-chamber", title: "Annealing Chamber", description: "Annealing chambers provide an enclosed arrangement for heat treatment processes where controlled heating and cooling are required by the application.", image: "/images/automation/annealing-chamber.jpg" },
      { slug: "heating-chamber-cooling-chamber", title: "Heating Chamber & Cooling Chamber", description: "Heating and cooling chambers support process steps that require components to be exposed to a defined thermal stage and subsequent cooling stage.", image: "/images/automation/heating-cooling-chambers.jpg" },
      { slug: "pick-to-light-system", title: "Pick-to-Light Systems", description: "Pick-to-light systems use visual prompts at storage or workstation locations to guide component selection during assembly and order preparation.", image: "/images/automation/pick-to-light.jpg" },
      { slug: "cut-to-length-applications", title: "Cut-to-Length Applications", description: "Cut-to-length applications feed and cut stock material to specified lengths as part of a manufacturing process.", image: "/images/automation/cut-to-length.jpg" },
    ],
  },
];

