import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ChevronDown, Plus } from "lucide-react";
import { Link } from "react-router";
import CKEditorLogo from "@/assets/ckeditor-logo.png";
import TipTapLogo from "@/assets/TipTap.svg";
import { NavLink } from "../components/NavLink";

const editorOptions = [
    { name: "CKEditor", to: "/crear-ck", logo: CKEditorLogo },
    { name: "Tiptap", to: "/crear", logo: TipTapLogo },
];

export const Navbar = () => (
    <nav
        aria-label="Navegación principal"
        className="mx-auto mt-4 flex w-fit max-w-[calc(100%_-_2rem)] flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-neutral-200 bg-neutral-100 p-1.5 shadow-sm select-none min-[440px]:rounded-full"
    >
        <div className="flex items-center gap-1">
            <NavLink to="/" title="Documentos" />
            <NavLink to="/empresas" title="Empresas" />
        </div>

        <DropdownMenu.Root modal={false}>
            <div className="inline-flex items-stretch text-sm font-medium text-white">
                <Link
                    to="/crear-ck"
                    className="inline-flex min-h-11 items-center gap-2 rounded-l-full bg-neutral-900 px-3.5 whitespace-nowrap transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-700"
                >
                    <Plus className="size-4" aria-hidden="true" />
                    Nuevo documento
                </Link>

                <DropdownMenu.Trigger
                    aria-label="Elegir editor para un nuevo documento"
                    className="grid min-h-11 min-w-11 cursor-pointer place-items-center rounded-r-full border-l border-white/20 bg-neutral-900 transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-700 data-[state=open]:bg-neutral-700"
                >
                    <ChevronDown className="size-4" aria-hidden="true" />
                </DropdownMenu.Trigger>
            </div>

            <DropdownMenu.Portal>
                <DropdownMenu.Content
                    align="end"
                    sideOffset={8}
                    collisionPadding={12}
                    className="z-50 min-w-45 rounded-xl border border-neutral-200 bg-white p-1 text-sm text-neutral-800 shadow-lg"
                >
                    {editorOptions.map(({ name, to, logo }) => (
                        <DropdownMenu.Item key={to} asChild>
                            <Link
                                to={to}
                                className="flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 whitespace-nowrap outline-none data-highlighted:bg-neutral-100 data-highlighted:text-neutral-950"
                            >
                                <img
                                    src={logo}
                                    alt=""
                                    draggable={false}
                                    className="size-5 shrink-0 object-contain"
                                />
                                Crear con {name}
                            </Link>
                        </DropdownMenu.Item>
                    ))}
                </DropdownMenu.Content>
            </DropdownMenu.Portal>
        </DropdownMenu.Root>
    </nav>
);
