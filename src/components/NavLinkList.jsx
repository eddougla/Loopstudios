import { memo } from "react";
import Link from "./Link";

const NavLinkList = memo(({ links, className = "", onClick }) => {
  return (
    <>
      {links.map((link) => (
        <Link key={link.label}>
          <a
            href={link.href}
            className={className}
            onClick={onClick}
          >
            {link.label}
          </a>
        </Link>
      ))}
    </>
  );
});

NavLinkList.displayName = "NavLinkList";

export default NavLinkList;
