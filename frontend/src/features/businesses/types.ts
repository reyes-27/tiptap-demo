export type filterItemOut = {
    id:string,
    name:string,
    slug:string,
}

export type BusinessCategory = {
    id: string;
    name: string;
    slug: string;
};

export type BusinessStatus = "AC" | "IN" | "PE" | "WA";

export type BusinessListItem = {
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
    description: string;
    slug: string;
    status: BusinessStatus;
    categories: BusinessCategory[];
};

export type BusinessFilters = {
    status?: BusinessStatus | null;
    categories?: readonly string[];
};

export type CreateBusinessPayload = {
    name: string;
    description: string;
    status?: BusinessStatus;
    categories: string[];
    contact: {
        email: string;
        phone: string;
    };
};

export type CreateBusinessResponse = {
    message: string;
};
