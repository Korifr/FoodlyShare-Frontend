export interface Country {
    id: number;
    name: string;
    description: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateCountryDTO {
    name: string;
    description: string;
}

export interface UpdateCountryDTO {
    name?: string;
    description?: string;
}

export interface CountryResponseDTO {
    id: number;
    name: string;
    description?: string;
}
