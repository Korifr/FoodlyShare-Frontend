import {
    Button,
    Container,
    Paper,
    Text,
    PasswordInput,
    Flex,
    Alert
  } from '@mantine/core';

import { Link, useSearchParams, } from 'react-router-dom';
import classes from './ForgotPassword.module.css';
import { useState } from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { resetPasswordSchema, ResetPasswordFormData } from "../../api/lib/validations/FormSchemas";
import AuthService from '../../api/services/Auth.service';
import { getErrorMessage } from '../../utils/error';
import { useNavigate } from 'react-router-dom';


export function ForgotPassword() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');

    const [serverError, setServerError] = useState<string | null>(null);
    const [serverSuccess, setServerSuccess] = useState<string | null>(null);

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ResetPasswordFormData> ({
        resolver: zodResolver(resetPasswordSchema),
    });

    const onSubmit = async (data: ResetPasswordFormData) => {
        if (!token) {
        setServerError("Le token est manquant.");
        return;
        }
    
        try {
        setServerError(null);
        setServerSuccess(null);
    
        const message = await AuthService.resetPassword(
            token, 
            data.newPassword, 
            data.confirmPassword
        );
    
        setServerSuccess(message);

            // Rediriger vers la page de connexion après un court délai
            setTimeout(() => {
                navigate('/login');
            }, 3000); // 3 secondes
    
        } catch (error: unknown) {
        console.error("Erreur lors de la réinitialisation du mot de passe", error);
          // Utilise la fonction getErrorMessage pour récupérer le message précis
        setServerError(getErrorMessage(error));
        }
    };


    if (!token) {
        return (
        <Container>
            <Flex justify="center" direction="column" align="center" style={{ minHeight: '80vh' }}>
                <Text c="black" ta="center" mt="lg">
                Demande non valide.
                </Text>
                <Button component={Link} to="/login" mt="md" color="orange">
                Retour à la connexion
                </Button>
            </Flex>
        </Container>
        );
    }


    return (

    <Container size={420} className={classes.container}>
    <Flex justify="center" direction="column" align="center" className={classes.flex}>
    <Paper withBorder shadow="md" p={30} mt={30} radius="md" style={{ width: '100%' }}>
        <Text size="lg" fw={500} mb="md" ta="center">
        Réinitialiser votre mot de passe
        </Text>

        {serverError && (
            <Alert color="red" mb="md">
                {serverError}
            </Alert>
        )}
        {serverSuccess && (
            <Alert color="green" mb="md">
                {serverSuccess}
            </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
        <PasswordInput
            label="Nouveau mot de passe"
            placeholder="Entrez votre nouveau mot de passe"
            {...register("newPassword")}
            error={errors.newPassword?.message}
            required
            mb="sm"
        />

        <PasswordInput
            label="Confirmer le mot de passe"
            placeholder="Confirmez votre nouveau mot de passe"
            {...register("confirmPassword")}
            error={errors.confirmPassword?.message}
            required
            mb="lg"
        />

        <Button fullWidth type="submit" color="orange" radius="xl" size="md" mb="sm" loading={isSubmitting}>
            Réinitialiser le mot de passe
        </Button>
        </form>

        <Button
        fullWidth
        component={Link}
        to="/login"
        variant="outline"
        color="orange"
        radius="xl"
        size="md"
        >
        Retour à la page de connexion
        </Button>
    </Paper>
    </Flex>
    </Container>
)}

