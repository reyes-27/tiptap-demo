import { Link } from "react-router"

type NavLinkProps = {
    to:string,
    title:string
}

export const NavLink = ({ to, title }: NavLinkProps) => {
    return (
        <Link
            to={to}
            className="flex h-12 items-center justify-center rounded-full px-5 text-sm font-medium whitespace-nowrap text-neutral-600 transition-colors duration-200 hover:bg-gray-200 hover:text-black"
        >
            {title}
        </Link>
    )
}