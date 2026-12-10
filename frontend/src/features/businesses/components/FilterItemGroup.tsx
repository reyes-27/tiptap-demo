import { useId, useState } from "react";

type FilterOption = {
    value: string;
    name: string;
};

type FilterItemGroupProps = {
    name: string;
    options: readonly FilterOption[];
} & (
    | {
          mode: "single";
          value: string | null;
          onChange: (value: string | null) => void;
      }
    | {
          mode: "multiple";
          values: readonly string[];
          onChange: (values: string[]) => void;
      }
);

export const FilterItemGroup = (props: FilterItemGroupProps) => {
    const id = useId();
    const [isOpen, setIsOpen] = useState(false);
    const { name, options } = props;

    if (props.mode === "single") {
        return (
            <div className="flex flex-col gap-1">
                <label htmlFor={id} className="text-sm font-medium">
                    {name}
                </label>

                <select
                    id={id}
                    value={props.value ?? ""}
                    onChange={(event) =>
                        props.onChange(event.currentTarget.value || null)
                    }
                    className="rounded-lg border border-neutral-300 bg-white px-3 py-2"
                >
                    <option value="">Todos</option>

                    {options.map(({ value, name }) => (
                        <option key={value} value={value}>
                            {name}
                        </option>
                    ))}
                </select>
            </div>
        );
    }

    const { values, onChange } = props;

    return (
        <div className="rounded-lg border border-neutral-300 bg-white">
            <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setIsOpen((open) => !open)}
                className="flex w-full items-center gap-2 px-3 py-2 text-left"
            >
                <span>{name}</span>
                {values.length > 0 && (
                    <span className="text-sm text-neutral-500">
                        ({values.length})
                    </span>
                )}
            </button>

            <div id={id} hidden={!isOpen} className="border-t border-neutral-200 p-2">
                {options.map((option) => (
                    <label key={option.value} className="flex items-center gap-2 px-1 py-1">
                        <input
                            type="checkbox"
                            checked={values.includes(option.value)}
                            onChange={(event) => {
                                const nextValues = event.currentTarget.checked
                                    ? [...values, option.value]
                                    : values.filter((value) => value !== option.value);

                                onChange(nextValues);
                            }}
                        />
                        {option.name}
                    </label>
                ))}
            </div>
        </div>
    );
};
