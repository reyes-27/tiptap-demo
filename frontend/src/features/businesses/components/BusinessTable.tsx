import type { BusinessListItem } from "../types";
import { BusinessStatusBadge } from "./BusinessStatusBadge";

type BusinessTableProps = {
    businesses: readonly BusinessListItem[];
};

export const BusinessTable = ({ businesses }: BusinessTableProps) => (
    <div
        role="region"
        aria-label="Tabla de empresas"
        tabIndex={0}
        className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-700"
    >
        <table className="w-full min-w-[40rem] text-left text-sm">
            <caption className="sr-only">Empresas</caption>

            <thead className="border-b border-neutral-200 bg-neutral-50 text-neutral-700">
                <tr>
                    <th scope="col" className="px-4 py-3">Empresa</th>
                    <th scope="col" className="w-2/5 px-4 py-3">Descripción</th>
                    <th scope="col" className="px-4 py-3">Estado</th>
                    <th scope="col" className="px-4 py-3">Categorías</th>
                </tr>
            </thead>

            <tbody className="divide-y divide-neutral-200">
                {businesses.map((business) => (
                    <tr key={business.id} className="align-top hover:bg-neutral-50">
                        <th scope="row" className="px-4 py-3 font-medium wrap-anywhere text-neutral-900">
                            {business.name}
                        </th>
                        <td className="px-4 py-3 wrap-anywhere whitespace-pre-line text-neutral-600">
                            {business.description || "—"}
                        </td>
                        <td className="px-4 py-3">
                            <BusinessStatusBadge status={business.status} />
                        </td>
                        <td className="px-4 py-3 wrap-anywhere text-neutral-600">
                            {business.categories.map(({ name }) => name).join(", ") || "—"}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);
