import { memo } from "react";
import Link from "./Link";

const NavLinkListItem = memo(({ links, className = "", onClick }) => {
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

NavLinkListItem.displayName = "NavLinkListItem";

export default NavLinkListItem;
