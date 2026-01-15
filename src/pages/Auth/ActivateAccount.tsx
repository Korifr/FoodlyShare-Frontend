import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ActivateAccountDTO } from "../../api/types/User.types";
import AuthService from "../../api/services/Auth.service";
import { Container, Paper, Title, Button, Text, Loader, Flex } from "@mantine/core";
import  LogoFs  from "../../components/logo";
import { Link } from "react-router-dom";



export function ActivateAccount() {
    const [searchParams] = useSearchParams();
    const [loading, setLoading] = useState(true);
    const [responseMessage, setResponseMessage] = useState<ActivateAccountDTO | null>(null);

    const token = searchParams.get("token");

    useEffect(() => {
        if(!token) {
            setResponseMessage({ success: false, message: "Token manquant pour l'activation du compte." });
            setLoading(false);
            return;
        }

        AuthService.activateAccount(token)
            .then((response) => {
                setResponseMessage(response);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Erreur lors de l'activation du compte", error);
                setResponseMessage({ success: false, message: "Erreur lors de l'activation du compte" });
                setLoading(false);
            });
    }, [token]);

    return (
    <>
        <LogoFs size={80} type="logo" />
        <Container size="sm" style={{ marginTop: 50 }}>
        
        <Flex direction="column" align="center" justify="center">
            <Paper p="xl" shadow="xs" radius="md" style={{ width: "100%", textAlign: "center" }} withBorder>
            <Title order={2} mb="md">Activation du compte</Title>

            {loading && <Loader variant="dots" size="xl" style={{ margin: "20px auto" }} />}

            {!loading && responseMessage && (
                <>
                    <Text
                        color={responseMessage.success ? "green" : "red"}
                        mb="md"
                        size="lg"
                        
                    >
                        {responseMessage.message}
                    </Text>
                    <Link to="/">
                        <Button color="orange" size="lg" radius="xl">
                            Retour à l'accueil
                        </Button>
                    </Link>
                </>
            )}

                {!loading && responseMessage?.success && (
                    <Link to="/login">
                        <Button color="orange" size="lg" radius="xl"
                        >
                        Aller à la connexion
                        </Button>
                    </Link>
                )}
                </Paper>
            </Flex>
        </Container>
    </>
    )

}