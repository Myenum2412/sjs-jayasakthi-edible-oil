import { Phone } from "lucide-react";
import Link from "next/link";
import { primaryAction, site } from "@/lib/site";
import { BrandIcon } from "./BrandIcon";

/** Phone-only action bar: the one fixed element besides the header. */
export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bone/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-[auto_auto_1fr] gap-2">
        <a
          href={`tel:${site.phones[0].tel}`}
          aria-label={`Call ${site.phones[0].display}`}
          className="btn btn-secondary !px-4"
        >
          <Phone className="size-5" aria-hidden />
        </a>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message us on WhatsApp"
          className="btn btn-secondary !px-4"
        >
          <BrandIcon name="whatsapp" size={22} />
        </a>
        <Link href={primaryAction.href} className="btn btn-primary">
          {primaryAction.label}
        </Link>
      </div>
    </nav>
  );
}
