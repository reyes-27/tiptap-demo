import { NavLink as RouterNavLink } from "react-router";

type NavLinkProps = {
    to: string;
    title: string;
};

export const NavLink = ({ to, title }: NavLinkProps) => (
    <RouterNavLink
        to={to}
        end
        className="inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium whitespace-nowrap text-neutral-600 transition-colors hover:bg-neutral-200 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-700 aria-[current=page]:bg-neutral-200 aria-[current=page]:text-neutral-950"
    >
        {title}
    </RouterNavLink>
);
