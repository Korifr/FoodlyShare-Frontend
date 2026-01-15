export interface MeasuringUnit {
    id: number;
    name: string;
    description: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateMeasuringUnitDTO {
    name: string;
    description: string;
}

export interface UpdateMeasuringUnitDTO {
    name?: string;
    description?: string;
}

export interface MeasuringUnitResponseDTO {
    id: number;
    name: string;

    description: string;
}