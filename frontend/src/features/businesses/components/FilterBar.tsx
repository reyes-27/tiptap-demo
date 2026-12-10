import { useState } from "react";
import { useBusinessCategories } from "../hooks";
import { FilterItemGroup } from "./FilterItemGroup";

const STATUS_OPTIONS = [
    { value: "AC", name: "Activa" },
    { value: "IN", name: "Inactiva" },
    { value: "PE", name: "Pendiente" },
    { value: "WA", name: "Esperando permisos" },
];

export const FilterBar = () => {
    const [status, setStatus] = useState<string | null>(null);
    const [categoryIds, setCategoryIds] = useState<string[]>([]);
    const { data: categories = [] } = useBusinessCategories();

    return (
        <section
            aria-label="Filtros de empresas"
            className="grid w-full items-start gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-3 sm:grid-cols-[minmax(0,14rem)_minmax(0,18rem)] sm:p-4"
        >
            <FilterItemGroup
                name="Estado"
                mode="single"
                options={STATUS_OPTIONS}
                value={status}
                onChange={setStatus}
            />

            <FilterItemGroup
                name="Categorías"
                mode="multiple"
                options={categories.map(({ id, name }) => ({ value: id, name }))}
                values={categoryIds}
                onChange={setCategoryIds}
            />
        </section>
    );
};