import { useBusinessCategories } from "../hooks";
import { BUSINESS_STATUS_OPTIONS } from "../status-options";
import type { BusinessStatus } from "../types";
import { FilterItemGroup } from "./FilterItemGroup";

type FilterBarProps = {
    status: BusinessStatus | null;
    categoryIds: readonly string[];
    onStatusChange: (status: BusinessStatus | null) => void;
    onCategoryChange: (categoryIds: string[]) => void;
    onClear: () => void;
};

export const FilterBar = ({
    status,
    categoryIds,
    onStatusChange,
    onCategoryChange,
    onClear,
}: FilterBarProps) => {
    const { data: categories = [], isPending, isError, refetch } = useBusinessCategories();

    return (
        <section
            aria-label="Filtros de empresas"
            className="grid w-full items-start gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-3 sm:grid-cols-[minmax(0,14rem)_minmax(0,18rem)_auto] sm:p-4"
        >
            <FilterItemGroup
                name="Estado"
                mode="single"
                options={BUSINESS_STATUS_OPTIONS}
                value={status}
                onChange={(value) => {
                    const option = BUSINESS_STATUS_OPTIONS.find((option) => option.value === value);
                    onStatusChange(option?.value ?? null);
                }}
            />

            <div className="sm:pt-6">
                {isPending ? (
                    <p role="status" className="py-2 text-sm text-neutral-600">
                        Cargando categorías…
                    </p>
                ) : isError ? (
                    <button
                        type="button"
                        onClick={() => void refetch()}
                        className="py-2 text-left text-sm text-neutral-700 underline underline-offset-4"
                    >
                        Reintentar cargar categorías
                    </button>
                ) : categories.length > 0 ? (
                    <FilterItemGroup
                        name="Categorías"
                        mode="multiple"
                        options={categories.map(({ id, name }) => ({ value: id, name }))}
                        values={categoryIds}
                        onChange={onCategoryChange}
                    />
                ) : (
                    <p className="py-2 text-sm text-neutral-600">
                        No hay categorías disponibles.
                    </p>
                )}
            </div>

            {(status !== null || categoryIds.length > 0) && (
                <button
                    type="button"
                    onClick={onClear}
                    className="justify-self-start rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-700 sm:mt-6"
                >
                    Limpiar filtros
                </button>
            )}
        </section>
    );
};
