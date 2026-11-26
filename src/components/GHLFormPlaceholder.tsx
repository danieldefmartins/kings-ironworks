"use client";

import GHLForm from "@/components/GHLForm";

interface GHLFormPlaceholderProps {
  service?: string;
  variant?: "default" | "compact";
}

/**
 * Service-page quote form. It used to embed the old third-party form iframe; it now renders the
 * same native form as /contact, which sends every request to 360 (/api/contact), with the page's
 * service preselected.
 */
export default function GHLFormPlaceholder({ service }: GHLFormPlaceholderProps) {
  return (
    <div className="w-full text-left text-foreground">
      <GHLForm service={service} />
    </div>
  );
}
