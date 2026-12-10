import TipTapLogo from '@/assets/TipTap.svg'
import CKEditorLogo from '@/assets/ckeditor-logo.png'
import { NavLink } from '../components/NavLink'
import { useState } from 'react'

export const Navbar = () => {
    const [isTipTap, SetIsTipTap] = useState<boolean>(true)
    const handleClick = () => {
        SetIsTipTap(!isTipTap)
    }
    return (
        <nav className="mx-auto mt-4 flex w-fit max-w-[calc(100%-2rem)] flex-wrap items-stretch justify-center gap-1.5 rounded-2xl border border-neutral-200 bg-neutral-100 p-1.5 sm:rounded-full">

            <NavLink to="/" title="Lista de documentos" />

            <div
             className="flex h-12 items-center justify-center gap-2 rounded-full bg-gray-300 px-6 text-black cursor-pointer"
             onClick={handleClick}
             >
                
                <img
                    src={isTipTap?TipTapLogo:CKEditorLogo}
                    className="w-7 select-none"
                    alt="Tiptap"
                />

                <h2 className="whitespace-nowrap font-extrabold tracking-tight select-none">
                    {isTipTap?'TipTap-Demo':'CKEditor-Demo'}
                </h2>
            </div>

            <NavLink
                to={isTipTap?"/crear":'/crear-ck'}
                title="Crear un documento"
            />
            <NavLink to="/empresas" title="Empresas" />
        </nav>
    )
}
