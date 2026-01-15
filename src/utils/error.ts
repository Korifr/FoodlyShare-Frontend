// utils/error.ts
interface AxiosErrorResponse {
    response?: {
      data?: {
        message?: string;
      };
    };
  }
  
  export function getErrorMessage(error: unknown): string {
    // Vérifie si error correspond à AxiosErrorResponse
    if (typeof error === "object" && error !== null) {
      const err = error as AxiosErrorResponse;
      if (err.response?.data?.message && typeof err.response.data.message === "string") {
        return err.response.data.message;
      }
    }
  
    if (error instanceof Error) return error.message;
  
    return "Une erreur est survenue";
  }
  