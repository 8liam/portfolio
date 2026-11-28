import Link from "next/link";

import { ARCHIVE_FOOTER_CONFIG as config } from "./archive-footer.config";

export function ArchiveFooter() {
  return (
    <div className="min-h-[10vh] grid grid-cols-1 md:grid-cols-3 border-b ">
      <div className="border-b md:border-r md:border-b-0  border-[#1C1C21] p-4 space-y-2 flex flex-col uppercase">
        <h6 className="font-semibold font-pixel-circle">{config.name}</h6>
        {config.links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-normal"
            target="_blank"
          >
            {link.label}
          </Link>
        ))}
      </div>
      <div
        className="border-b md:border-r md:border-b-0 border-[#1C1C21] p-4"
        id={config.contactId}
      >
        <h6 className="font-semibold font-pixel-circle">
          {config.contactHeading}
        </h6>
        <Link href={`mailto:${config.email}`} className="font-normal">
          {config.email}
        </Link>
      </div>
      <div className="p-4">
        <h6 className="font-semibold font-pixel-circle">{config.role}</h6>
      </div>
    </div>
  );
}
