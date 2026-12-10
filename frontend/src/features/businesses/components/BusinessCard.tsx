import { BUSINESS_STATUS_OPTIONS } from "../status-options";
import type { BusinessListItem, BusinessStatus } from "../types";

type BusinessCardProps = {
    business: BusinessListItem;
};

const statusStyles: Record<BusinessStatus, string> = {
    AC: "bg-green-50 text-green-800",
    IN: "bg-neutral-100 text-neutral-700",
    PE: "bg-amber-50 text-amber-800",
    WA: "bg-blue-50 text-blue-800",
};

export const BusinessCard = ({ business }: BusinessCardProps) => {
    const statusLabel = BUSINESS_STATUS_OPTIONS.find(
        ({ value }) => value === business.status,
    )?.name ?? business.status;

    return (
        <article className="flex h-full min-w-0 flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
            <header className="flex flex-wrap items-start justify-between gap-2">
                <h2 className="min-w-0 wrap-anywhere text-lg font-semibold text-neutral-900">
                    {business.name}
                </h2>
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[business.status] ?? statusStyles.IN}`}>
                    {statusLabel}
                </span>
            </header>

            {business.description && (
                <p className="wrap-anywhere whitespace-pre-line text-sm/6 text-neutral-600">
                    {business.description}
                </p>
            )}

            {business.categories.length > 0 && (
                <ul aria-label="Categorías" className="mt-auto flex flex-wrap gap-2">
                    {business.categories.map(({ id, name }) => (
                        <li key={id} className="max-w-full wrap-anywhere rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-700">
                            {name}
                        </li>
                    ))}
                </ul>
            )}
        </article>
    );
};
