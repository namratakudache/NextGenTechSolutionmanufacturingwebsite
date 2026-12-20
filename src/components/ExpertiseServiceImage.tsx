"use client";

import { useState } from "react";
import Image from "next/image";
import ExpertiseImagePlaceholder from "@/components/ExpertiseImagePlaceholder";

export default function ExpertiseServiceImage({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <div className="expertise-service-media"><ExpertiseImagePlaceholder label={alt} variant="card" /></div>;
  }

  return (
    <div className="expertise-service-media">
      <Image
        src={src}
        alt={alt}
        width={900}
        height={650}
        sizes="(max-width: 800px) 100vw, 50vw"
        className="expertise-service-image"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
