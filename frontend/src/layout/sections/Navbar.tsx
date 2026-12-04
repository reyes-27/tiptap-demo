import TipTapLogo from '@/assets/TipTap.svg'
import { NavLink } from '../components/NavLink'
export const Navbar = () => {
    return (
        <nav className="mx-auto mt-4 grid w-fit grid-cols-[1fr_auto_1fr] items-stretch gap-1.5 rounded-full border border-neutral-200 bg-neutral-100 p-1.5">

            <NavLink to="/" title="Lista de documentos" />

            <div className="flex h-12 items-center justify-center gap-2 rounded-full bg-gray-300 px-6 text-black">
                <img
                    src={TipTapLogo}
                    className="w-7"
                    alt="Tiptap"
                />

                <h2 className="whitespace-nowrap font-extrabold tracking-tight">
                    TipTap-Demo
                </h2>
            </div>

            <NavLink
                to="crear/"
                title="Crear un documento"
            />
        </nav>
    )
}