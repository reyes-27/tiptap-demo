import { useState } from "react";
import { useBusinesses } from "../hooks";
import type { BusinessStatus } from "../types";
import { BusinessCard } from "./BusinessCard";
import { BusinessTable } from "./BusinessTable";
import { FilterBar } from "./FilterBar";

export const BusinessList = () => {
    const [isTable, setIsTable] = useState(true);
    const [status, setStatus] = useState<BusinessStatus | null>(null);
    const [categoryIds, setCategoryIds] = useState<string[]>([]);
    const { data: businesses = [], isPending, isError, refetch } = useBusinesses({
        status,
        categories: categoryIds,
    });

    const hasFilters = status !== null || categoryIds.length > 0;

    const clearFilters = () => {
        setStatus(null);
        setCategoryIds([]);
    };

    return (
        <main className="mx-auto max-w-6xl space-y-5 px-4 py-8 sm:px-6">
            <header className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
                    Empresas
                </h1>

                <div
                    role="group"
                    aria-label="Vista de empresas"
                    className="inline-flex gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1"
                >
                    <button
                        type="button"
                        aria-pressed={isTable}
                        onClick={() => setIsTable(true)}
                        className="rounded-lg px-3 py-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900 aria-pressed:bg-white aria-pressed:text-neutral-900 aria-pressed:shadow-sm"
                    >
                        Tabla
                    </button>
                    <button
                        type="button"
                        aria-pressed={!isTable}
                        onClick={() => setIsTable(false)}
                        className="rounded-lg px-3 py-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900 aria-pressed:bg-white aria-pressed:text-neutral-900 aria-pressed:shadow-sm"
                    >
                        Tarjetas
                    </button>
                </div>
            </header>

            <FilterBar
                status={status}
                categoryIds={categoryIds}
                onStatusChange={setStatus}
                onCategoryChange={setCategoryIds}
                onClear={clearFilters}
            />

            {isPending ? (
                <p role="status" className="py-6 text-sm text-neutral-600">
                    Cargando empresas…
                </p>
            ) : isError ? (
                <div role="alert" className="rounded-2xl border border-neutral-200 bg-white p-5">
                    <p className="text-sm text-neutral-700">
                        No se pudieron cargar las empresas.
                    </p>
                    <button
                        type="button"
                        onClick={() => void refetch()}
                        className="mt-3 text-sm font-medium text-neutral-900 underline underline-offset-4"
                    >
                        Reintentar
                    </button>
                </div>
            ) : businesses.length === 0 ? (
                <p role="status" className="rounded-2xl border border-dashed border-neutral-300 p-6 text-sm text-neutral-600">
                    {hasFilters
                        ? "No hay empresas que coincidan con los filtros."
                        : "Aún no hay empresas registradas."}
                </p>
            ) : isTable ? (
                <BusinessTable businesses={businesses} />
            ) : (
                <ul aria-label="Empresas" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {businesses.map((business) => (
                        <li key={business.id} className="min-w-0">
                            <BusinessCard business={business} />
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
};
