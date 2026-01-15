export interface Tag {
    id: number;
    name: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateTagDTO {
    name: string;
}

export interface UpdateTagDTO {
    name?: string;
}

export interface TagResponseDTO {
    id: number;
    name: string;
}
