import api from "../lib/axios";
import {
    CreateMeasuringUnitDTO,
    UpdateMeasuringUnitDTO,
    MeasuringUnitResponseDTO,
} from "../types/MeasuringUnit.types";

class MeasuringUnitService {

    async createMeasuringUnit(data: CreateMeasuringUnitDTO): Promise<MeasuringUnitResponseDTO> {
        try {
            const response = await api.post<MeasuringUnitResponseDTO>("/measuringunit/create", data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la création de l'unité de mesure", error);
            throw new Error("Erreur lors de la création de l'unité de mesure");
        }
    }

    async updateMeasuringUnit(id: number, data: UpdateMeasuringUnitDTO): Promise<MeasuringUnitResponseDTO> {
        try {
            const response = await api.put<MeasuringUnitResponseDTO>(`/measuringunit/update/${id}`, data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour de l'unité de mesure", error);
            throw new Error("Erreur lors de la mise à jour de l'unité de mesure");
        }
    }

    async getMeasuringUnitById(id: number): Promise<MeasuringUnitResponseDTO> {
        try {
            const response = await api.get<MeasuringUnitResponseDTO>(`/measuringunit/${id}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de l'unité de mesure", error);
            throw new Error("Erreur lors de la récupération de l'unité de mesure");
        }
    }

    async getMeasuringUnitByName(name: string): Promise<MeasuringUnitResponseDTO[]> {
        try {
            const response = await api.get<MeasuringUnitResponseDTO[]>(`/measuringunit/name?name=${encodeURIComponent(name)}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de l'unité de mesure", error);
            throw new Error("Erreur lors de la récupération de l'unité de mesure");
        }
    }

    async getAllMeasuringUnits(): Promise<MeasuringUnitResponseDTO[]> {    
        try {
            const response = await api.get<MeasuringUnitResponseDTO[]>("/measuringunit/all");
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de toutes les unités de mesure", error);
            throw new Error("Erreur lors de la récupération de toutes les unités de mesure");
        }
    }

    async deleteMeasuringUnit(id: number): Promise<void> {
        try {
            await api.delete(`/measuringunit/delete/${id}`);
        } catch (error) {
            console.error("Erreur lors de la suppression de l'unité de mesure", error);
            throw new Error("Erreur lors de la suppression de l'unité de mesure");
        }
    }

}

export const measuringUnitService = new MeasuringUnitService();