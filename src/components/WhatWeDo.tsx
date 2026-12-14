// "use client";

// import { Cog, DraftingCompass, Factory, Ruler, Settings, Wrench } from "lucide-react";
// import { whatWeDo } from "@/config/site";
// import { useScrollReveal } from "@/components/useScrollReveal";

// const serviceIcons = [DraftingCompass, Settings, Cog, Factory, Ruler, Wrench];

// export default function WhatWeDo() {
//   const sectionRef = useScrollReveal<HTMLElement>();

//   return (
//     <section ref={sectionRef} className="what-we-do section" aria-labelledby="what-we-do-title">
//       <div className="wrap">
//         <p className="what-we-do-eyebrow">{whatWeDo.eyebrow}</p>
//         <h2 id="what-we-do-title" data-scroll-reveal>{whatWeDo.title}</h2>
//         <div className="what-we-do-grid">
//           {whatWeDo.services.map((service, index) => {
//             const Icon = serviceIcons[index % serviceIcons.length];
//             return (
//               <article className="what-we-do-card" key={service.title} data-scroll-reveal>
//                 <div className="what-we-do-media" aria-hidden="true">
//                   <Icon />
//                 </div>
//                 <div className="what-we-do-card-body">
//                   <h3>{service.title}</h3>
//                   <p>{service.description}</p>
//                   <a
//                     className="what-we-do-link"
//                     href={service.href}
//                     aria-label={`Learn more about ${service.title}`}
//                   >
//                     Learn More <span aria-hidden="true">&#8594;</span>
//                   </a>
//                 </div>
//               </article>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import { whatWeDo } from "@/config/site";
import { useScrollReveal } from "@/components/useScrollReveal";

export default function WhatWeDo() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      className="what-we-do section"
      aria-labelledby="what-we-do-title"
    >
      <div className="wrap">
        <p className="what-we-do-eyebrow">
          {whatWeDo.eyebrow}
        </p>

        <h2 id="what-we-do-title" data-scroll-reveal>
          {whatWeDo.title}
        </h2>

        <div className="what-we-do-grid">
          {whatWeDo.services.map((service) => (
            <article
              className="what-we-do-card"
              key={service.title}
              data-scroll-reveal
            >
              <div className="what-we-do-media">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                />
              </div>

              <div className="what-we-do-card-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <a
                  className="what-we-do-link"
                  href={service.href}
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn More <span aria-hidden="true">&#8594;</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

