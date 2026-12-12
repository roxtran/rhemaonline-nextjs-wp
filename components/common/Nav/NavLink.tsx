import Link from "next/link";
import { useRouter } from "next/router";
import React, { ReactElement, ReactNode } from "react";

interface NavProps {
  children: ReactNode;
  href: string;
}

export default function NavLink({ children, href }: NavProps) {
  const child = React.Children.only(children);
  const router = useRouter();

  const isActive =
    router.pathname === href || (href === "/rhema-foodbank" && router.pathname.startsWith("/rhema-foodbank"));

  return (
    <Link href={href} legacyBehavior>
      {React.cloneElement(child as ReactElement, {
        "aria-current": isActive ? "page" : null
      })}
    </Link>
  );
}
