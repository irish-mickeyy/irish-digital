import {
  Car,
  CreditCard,
  FileText,
  Fingerprint,
  GraduationCap,
  Landmark,
  Laptop,
  ShieldCheck,
  Vote,
} from "lucide-react";

const ICON_MAP = {
  CreditCard,
  Fingerprint,
  Vote,
  Car,
  Landmark,
  GraduationCap,
  Laptop,
  ShieldCheck,
  FileText,
} as const;

export function ServiceIcon({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] ?? FileText;
  return <Icon className={className} aria-hidden="true" />;
}
