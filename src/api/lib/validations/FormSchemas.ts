import { z } from "zod";
import { userService } from "../../services/User.service";


// Schema de validation pour le formulaire d'inscription
export const registerSchema = z
    .object({
        username: z
            .string()
            .min(3, { message: "l'utilsateur doit contenir au moins 3 caractères" })
            .max(50, { message: "l'utilsateur doit contenir au maximum 50 caractères" })
            .trim(),
        email: z
            .string()            
            .email({ message: "l'adresse email est invalide" })
            .min(3, { message: "l'adresse email doit contenir au moins 3 caractères" })
            .max(50, { message: "l'adresse email doit contenir au maximum 50 caractères" })
            .trim(),
        password: z
            .string()
            .min(8, { message: "le mot de passe doit contenir au moins 8 caractères" })
            .max(255, { message: "le mot de passe doit contenir au maximum 255 caractères" })
            .regex(/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=])(?=\S+$).{8,}$/, { message: "Le mot de passe doit contenir au moins une majuscule, une minuscule, un chiffre et un caractère spécial." })
            .trim(),
        confirmPassword: z
            .string()
            .min(1, {message: "la confirmation du mot de passe est requise"})
            .trim(),
    })

            .refine(data => data.password === data.confirmPassword, {
                message: "les mots de passe ne correspondent pas",
                path: ["confirmPassword"]
            })
            
    

    export type RegisterFormData = z.infer<typeof registerSchema>;


    const usernameRegex = /^[a-zA-Z0-9_]{3,50}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


    // Schema de validation pour le formulaire de connexion
    export const loginSchema = z
        .object({
            identifier: z
                .string()
                .min(3, { message: "l'identifiant doit contenir au moins 3 caractères" })
                .max(50, { message: "l'identifiant doit contenir au maximum 50 caractères" })
                .trim()
                .refine((val) => usernameRegex.test(val) || emailRegex.test(val), {
                    message: "l'identifiant doit être un nom d'utilisateur ou une adresse email valide",
                }
            ),
            password: z
                .string()
                .min(8, { message: "le mot de passe doit contenir au moins 8 caractères" })
                .max(255, { message: "le mot de passe doit contenir au maximum 255 caractères" })
                .trim()
        });

    export type LoginFormData = z.infer<typeof loginSchema>;

    // Schéma de validation pour la mise à jour du profil

    // Schéma de validation pour la création de media recette

    export const createMediaRecipeSchema = z
        .object({
            name: z
                .string() 
                .min(3, { message: "le nom de la recette doit contenir au moins 3 caractères" })
                .max(100, { message: "le nom de la recette doit contenir au maximum 100 caractères" }),
            description: z
                .string()
                .min(1, { message: "La description du média est requise" })
                .max(1000, { message: "La description du média doit contenir au maximum 1000 caractères" }),
            picture: z
                .string()
                .min(1, { message: "L'image du média est requise" })
                .max(255, { message: "Le lien de l'image doit contenir au maximum 255 caractères" })
                .url({ message: "Le lien de l'image doit être une URL valide" })
                .refine(
                    (val) =>
                      val.endsWith(".png") ||
                      val.endsWith(".jpg") ||
                      val.endsWith(".jpeg") ||
                      val.endsWith(".webp"),
                    { message: "L'image doit être au format PNG, JPG, JPEG ou WEBP" }
                  ),
        });

    // Schéma de validation pour la création des étapes

    export const createStepSchema = z
        .object({
            name: z
                .string() 
                .min(3, { message: "le nom de la recette doit contenir au moins 3 caractères" })
                .max(100, { message: "le nom de la recette doit contenir au maximum 100 caractères" }),
            description: z
                .string()
                .min(1, { message: "La description de l'etape est requise" })
                .max(1000, { message: "La description de l'etape doit contenir au maximum 1000 caractères" })
        })

    // Schéma de validation pour le création de recette

    export const createRecipeSchema = z
        .object({
            name: z
                .string() 
                .min(3, { message: "le nom de la recette doit contenir au moins 3 caractères" })
                .max(100, { message: "le nom de la recette doit contenir au maximum 100 caractères" })
                .trim(),
            description: z
                .string()
                .min(1, { message: "La description de la recette est requise" })
                .max(1000, { message: "La description de la recette doit contenir au maximum 1000 caractères" })
                .trim(),
            quantityPortion: z
                .number()
                .min(1, { message: "La quantité de portion est requise" })
                .max(1000, { message: "La quantité de portion doit être au maximum 1000" }),
            preparationTime: z
                .number()
                .min(1, { message: "Le temps de preparation est requis" })
                .max(1440, { message: "Le temps de preparation doit être au maximum 1440" }),
            cookingTime: z
                .number()
                .min(0, { message: "Le temps de cuisson est requis et ne peut être négatif" })
                .max(1440, { message: "Le temps de cuisson doit être au maximum 1440" }),
            userId: z
                .number()
                .min(1, { message: "L'utilisateur est requis" }),
            categoryId: z
                .array(z.number())
                .min(1, { message: "Au moins une catégorie est requise" }),
            ingredientId: z
                .array(z.number())
                .min(1, { message: "Au moins un ingrédient est requis" }),
            countryId: z
                .number()
                .min(1, { message: "Le pays est requis" }),
            tagId: z
                .array(z.number())
                .optional(),
            steps: z
                .array(createStepSchema)
                .min(1, { message: "Au moins une étape est requise" }),
            mediaRecipes: z
                .array(createMediaRecipeSchema)
                .optional(),
        })

        export type CreateRecipeFormData = z.infer<typeof createRecipeSchema>;

        export const updateUserFormData = (currentUserId?: number) =>
            z.object({
            username: z
                .string()
                .min(3, { message: "Le nom d'utilisateur doit contenir au moins 3 caractères" })
                .max(50, { message: "Le nom d'utilisateur doit contenir au maximum 50 caractères" })
                .trim()
                .refine(
                async (username) => {
                    const isTaken = await userService.isUsernameTaken(username, currentUserId);
                    return !isTaken;
                },
                { message: "Ce nom d'utilisateur est déjà utilisé" }
                ),
    
            email: z
                .string()
                .email({ message: "L'adresse email est invalide" })
                .min(3, { message: "L'adresse email doit contenir au moins 3 caractères" })
                .max(50, { message: "L'adresse email doit contenir au maximum 50 caractères" })
                .trim(),
        
        
            name: z.string().max(50).optional(),
        
            firstName: z.string().max(50).optional(),
            }
            );
        
        export type UpdateUserFormData = z.infer<ReturnType<typeof updateUserFormData>>;

        // Schéma de validation pour le formulaire de mot de passe oublié
        export const resetPasswordSchema = z
            .object({
                newPassword: z
                    .string()
                    .min(8, { message: "Le nouveau mot de passe doit contenir au moins 8 caractères" })
                    .max(100, { message: "Le nouveau mot de passe doit contenir au maximum 100 caractères" })
                    .regex(/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=])(?=\S+$).{8,}$/, {
                        message: "Le mot de passe doit contenir au moins une majuscule, une minuscule, un chiffre et un caractère spécial."
                    }),
                confirmPassword: z
                    .string()
                    .min(8, { message: "Le nouveau mot de passe doit contenir au moins 8 caractères" })
                    .max(100, { message: "Le nouveau mot de passe doit contenir au maximum 100 caractères" })
                    .regex(/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=])(?=\S+$).{8,}$/, {
                        message: "Le mot de passe doit contenir au moins une majuscule, une minuscule, un chiffre et un caractère spécial."
                    }),
            })
            .refine(
                (data) =>
                {
                    if (data.newPassword) {
                        return data.newPassword === data.confirmPassword;
                        }
                        return true;
            });

            export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;







