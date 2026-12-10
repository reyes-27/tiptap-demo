import { BUSINESS_STATUS_OPTIONS } from "../status-options";
import type { BusinessStatus } from "../types";

const statusStyles: Record<BusinessStatus, string> = {
    AC: "bg-green-50 text-green-800",
    IN: "bg-neutral-100 text-neutral-700",
    PE: "bg-amber-50 text-amber-800",
    WA: "bg-blue-50 text-blue-800",
};

export const BusinessStatusBadge = ({ status }: { status: BusinessStatus }) => {
    const label =
        BUSINESS_STATUS_OPTIONS.find(({ value }) => value === status)?.name ?? status;

    return (
        <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status] ?? statusStyles.IN}`}>
            {label}
        </span>
    );
};
