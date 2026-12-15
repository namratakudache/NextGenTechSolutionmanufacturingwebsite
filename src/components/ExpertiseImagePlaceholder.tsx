import { Factory } from "lucide-react";

export default function ExpertiseImagePlaceholder({ label, variant = "wide" }: { label: string; variant?: "wide" | "card" | "gallery" }) {
  return (
    <div className={`expertise-placeholder expertise-placeholder-${variant}`} role="img" aria-label={`Image placeholder: ${label}`}>
      <div className="expertise-placeholder-grid" aria-hidden="true" />
      <Factory aria-hidden="true" />
      <span>IMAGE PLACEHOLDER</span>
      <small>{label}</small>
    </div>
  );
}
