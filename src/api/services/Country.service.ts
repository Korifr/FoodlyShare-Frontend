import api from "../lib/axios";
import {
    CreateCountryDTO,
    UpdateCountryDTO,
    CountryResponseDTO,
} from "../types/Country.types";

class CountryService {

    async createCountry(data: CreateCountryDTO): Promise<CountryResponseDTO> {
        try {
            const response = await api.post<CountryResponseDTO>("/country/create", data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la création du pays", error);
            throw new Error("Erreur lors de la création du pays");
        }
    }

    async updateCountry(id: number, data: UpdateCountryDTO): Promise<CountryResponseDTO> {
        try {
            const response = await api.put<CountryResponseDTO>(`/country/update/${id}`, data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour du pays", error);
            throw new Error("Erreur lors de la mise à jour du pays");
        }
    }

    async getCountryById(id: number): Promise<CountryResponseDTO> {
        try {
            const response = await api.get<CountryResponseDTO>(`/country/${id}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération du pays", error);
            throw new Error("Erreur lors de la récupération du pays");
        }
    }

    async getCountryByName(name: string): Promise<CountryResponseDTO[]> {
        try {
            const response = await api.get<CountryResponseDTO[]>(`/country/name?name=${encodeURIComponent(name)}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération du pays", error);
            throw new Error("Erreur lors de la récupération du pays");
        }
    }

    async getAllCountries(): Promise<CountryResponseDTO[]> {    
        try {
            const response = await api.get<CountryResponseDTO[]>("/country/all");
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de toutes les payss", error);
            throw new Error("Erreur lors de la récupération de toutes les payss");
        }
    }

    async deleteCountry(id: number): Promise<void> {
        try {
            await api.delete(`/country/delete/${id}`);
        } catch (error) {
            console.error("Erreur lors de la suppression du pays", error);
            throw new Error("Erreur lors de la suppression du pays");
        }
    }

}

export const countryService = new CountryService();