export interface Category {
    id: number;
    name: string;
    description: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateCategoryDTO {
    name: string;
    description: string;
}

export interface UpdateCategoryDTO {
    name?: string;
    description?: string;
}

export interface CategoryResponseDTO {
    id: number;
    name: string;
    description: string;
}