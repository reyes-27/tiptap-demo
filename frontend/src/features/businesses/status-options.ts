import type { BusinessStatus } from "./types";

export const BUSINESS_STATUS_OPTIONS = [
    { value: "AC", name: "Activa" },
    { value: "IN", name: "Inactiva" },
    { value: "PE", name: "Pendiente" },
    { value: "WA", name: "Esperando permisos" },
] as const satisfies readonly { value: BusinessStatus; name: string }[];
