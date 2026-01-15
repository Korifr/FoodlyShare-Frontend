import api from "../lib/axios";
import { BugReport } from "../types/support.types";

class SupportService {

    async sendBugReport(data: BugReport): Promise<{ message: string }> {
        try {
            const response = await api.post<{ message: string }>("/support/bug-report", data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de l'envoi du rapport de bug", error);
            throw new Error("Erreur lors de l'envoi du rapport de bug");
        }
    }
}

export default new SupportService();