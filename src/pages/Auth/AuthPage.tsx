import {
    Button,
    Container,
    Paper,
    Text,
    TextInput,
    Grid,
    Flex,
    PasswordInput,
    Modal,
  } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormData, registerSchema, RegisterFormData } from "../../api/lib/validations/FormSchemas";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../api/hooks/useAuth';
import authService from '../../api/services/Auth.service';
import { LoginCredentials } from '../../api/types/User.types';
import classes from './AuthPage.module.css';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getErrorMessage } from '../../utils/error';
import { AxiosError } from "axios";

export function AuthPage() {


  const [formPosition, setFormPosition] = useState<"left" | "right">("left");
  const location = useLocation();
  const { login } = useAuth();
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [email, setEmail] = useState("");

  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [isRegisterLoading, setIsRegisterLoading] = useState(false);
  const [isForgotLoading, setIsForgotLoading] = useState(false);

  const isMobile = useMediaQuery('(max-width: 768px)');

  useEffect(() => {
    if (location.pathname === "/register") {
      setFormPosition("right");
    } else {
      setFormPosition("left");
    }
  }, [location.pathname]);

  useEffect(() => {
    if (formPosition === "left") {
      navigate("/login");
    } else {
      navigate("/register");
    }
  }, [formPosition, navigate]);

  const {
    register: loginRegister,
    handleSubmit: handleLoginSubmit,
    formState: { errors: errorsLogin },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  const {
    register: register,
    handleSubmit: handleRegisterSubmit,
    formState: { errors: errorsRegister },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
  });


  const handleForgotPassword = async () => {
    try {
      setSuccessMessage(null);
      setErrorMessage(null);
      setIsForgotLoading(true);
      const message = await authService.forgotPassword(email);
      setSuccessMessage(message);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setIsForgotLoading(false);
    }
  };

  const onSubmitLogin = async (data: LoginFormData) => {
    const payload: LoginCredentials = {
        identifier: data.identifier, // peut être mail ou username
        password: data.password,
    };

    try {
        setIsLoginLoading(true);
        setErrorMessage(null);

        const response = await login(payload);
        localStorage.setItem('jwtToken', response.access_token);

        const userInfo = response.user_info;
        if (userInfo) {
            if (userInfo.roles?.includes("ROLE_ADMIN")) {
                navigate('/dashboard');
            } else {
                navigate('/');
            }
        } else {
            setErrorMessage("Erreur de connexion : utilisateur manquant dans la réponse.");
        }
    } catch (error: unknown) {
        setErrorMessage("Nom d'utilisateur ou mot de passe incorrect.");
        console.error(getErrorMessage(error));
        } finally {
          setIsLoginLoading(false);
        }
      };


  

      const onSubmitRegister = async (data: RegisterFormData) => {
        try {
          setIsRegisterLoading(true);
          setErrorMessage(null);
          setSuccessMessage(null);
      
          await registerUser(data);
          setSuccessMessage("Inscription réussie ! Un email de confirmation a été envoyé.");
      
          navigate("/", { state: { registrationSuccess: true } });
        } catch (error: unknown) {
          console.error("Erreur lors de l'inscription :", error);
      
          let backendMessage = 'Une erreur est survenue';
      
          if (error instanceof AxiosError) {
            const respData = error.response?.data;
            if (respData) {
              if (typeof respData === 'string') {
                backendMessage = respData; // Texte brut
              } else if ('message' in respData && typeof respData.message === 'string') {
                backendMessage = respData.message; // JSON { message: ... }
              } else if ('errors' in respData) {
                const errs = respData.errors;
                if (Array.isArray(errs)) backendMessage = errs.join(', ');
                else backendMessage = Object.values(errs).flat().join(', ');
              }
            }
          } else if (error instanceof Error) {
            backendMessage = error.message;
          }
      
          setErrorMessage(backendMessage);
        } finally {
          setIsRegisterLoading(false);
        }
      };
      
  

  return (
  <>
    {!isMobile && (
      <Container fluid p={0} className={classes.container}>
        <Grid gutter={0} className={classes.grid}>
        {/* Colonne gauche avec formulaire */}
        <Grid.Col span={6}>
          <Flex
            align="center"
            justify="center"
            direction="column"
            style={{
              height: "100vh",
              width: "100%",
              backgroundImage: "url(/public/img/meal-2834549_1920.jpg)",
              backgroundSize: "cover",
              position: "relative",
            }}
          >
            <Paper
              p="xl"
              shadow="lg"
              radius="md"
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.8)",
              }}
            >
              <Flex align="center" justify="center" direction="column">
                <Text mb={20} size="xl" color="white">
                  Vous êtes déjà inscrit ?
                </Text>
                <Button variant="outline" color="orange" size="lg" radius="xl" onClick={() => setFormPosition("left")}>
                  Connectez vous
                </Button>
              </Flex>
            </Paper>
            <Paper
              p="xl"
              shadow="lg"
              style={{
                position: "absolute",
                top: 0,
                left: formPosition === "left" ? "0" : "100%",
                backgroundColor: "white",
                width: "100%",
                height: "100%",
                transition: "all 0.5s ease",
                zIndex: 99,
              }}
            >
            
              <form style={{ width: "100%", height: "100%" }} onSubmit={formPosition === 'left' ? handleLoginSubmit(onSubmitLogin) : handleRegisterSubmit(onSubmitRegister)}>
                {formPosition === "left" ? (
                <>
                  <Link to="/" style={{ textDecoration: 'none'}}>
                    <Button variant="outline" color="orange" size="lg" radius="xl">
                      Retour a l'accueil
                    </Button>
                  </Link>
                  <Flex
                  align={"center"}
                  justify={"center"}
                  direction={"column"}
                  style={{ height: "100%" }}
                  >
                    {errorMessage &&  
                      <Paper p="xl" mb="20" shadow="xs" radius="md" style={{ backgroundColor: '#ffe6e6', border: '1px solid red', width: '100%', maxWidth: '300px', textAlign: 'center'}}>
                        <Text color="red" mb="sm">{errorMessage}</Text>
                      </Paper>
                    }
                    <Text mb="md"  color="black" fw={700} className={classes.title}>
                      Connexion
                    </Text>
                    <TextInput
                      {...loginRegister("identifier")}
                      error={errorsLogin.identifier ? (
                        <div style={{
                          whiteSpace: 'normal',
                          wordBreak: 'break-word',
                          fontSize: '0.8rem',
                          lineHeight: 1.2,
                          maxWidth: '200px',
                        }}>
                          {errorsLogin.identifier.message}
                        </div>
                      ) : undefined}
                      style={{ width: '100%', maxWidth: '300px' }}
                      label="Nom d'utilisateur"
                      placeholder="Votre nom"
                      mb="sm"
                      size='xl'
                      required
                    />
                    <PasswordInput
                      {...loginRegister("password")}
                      error={errorsLogin.password ? (
                      <div 
                        style={{ 
                          whiteSpace: 'normal',
                          wordBreak: 'break-word',
                          fontSize: '0.8rem',
                          lineHeight: 1.2,
                          maxWidth: '200px',}}>
                          {errorsLogin.password?.message}
                        </div>
                        ) : undefined}
                      style={{ width: '100%', maxWidth: '300px' }}
                      label="Mot de passe"
                      placeholder="********"
                      type="password"
                      mb="md"
                      size='xl'
                      required
                    />
                    <Text size="sm" style={{ marginBottom: '20px', cursor: 'pointer' }}>
                      <span 
                        onClick={() => setForgotModalOpen(true)} 
                        style={{ textDecoration: 'underline', color: 'orange' }}
                      >
                        Mot de passe oublié ?
                      </span>
                    </Text>
                    <Button  color="orange" radius="xl" size="xl" type="submit" mt={"md"} loading={isLoginLoading}>
                      Connexion
                    </Button>
                  </Flex>
                </>
                ) : (

                <>
                  <Link to="/" style={{ textDecoration: 'none'}}>
                    <Button variant="outline" color="orange" size="lg" radius="xl">
                      Retour a l'accueil
                    </Button>
                  </Link>
                  <Flex
                  align={"center"}
                  justify={"center"}
                  direction={"column"}
                  style={{ height: "100%" }}
                  >
                    {errorMessage &&  
                      <Paper p="xl" mb="20" shadow="xs" radius="md" style={{ backgroundColor: '#ffe6e6', border: '1px solid red', width: '100%', maxWidth: '300px', textAlign: 'center'}}>
                        <Text color="red" mb="sm">{errorMessage}</Text>
                      </Paper>
                    }
                    <Text mb="md"  color="black" fw={700} className={classes.title}>
                      Inscription
                    </Text>
                    <TextInput
                      {...register("username")}
                      error={errorsRegister.username ?(
                      <div 
                        style={{ whiteSpace: 'normal',
                          wordBreak: 'break-word',
                          fontSize: '0.8rem',
                          lineHeight: 1.2,
                          maxWidth: '200px', }}>
                          {errorsRegister.username?.message}
                        </div>
                        ) : undefined}
                      style={{ width: '100%', maxWidth: '300px' }}
                      label="Nom d'utilisateur"
                      placeholder="Votre nom"
                      mb="sm"
                      size='xl'
                      required
                    />
                    <TextInput
                      {...register("email")}
                      error={errorsRegister.email ? (
                      <div 
                        style={{ whiteSpace: 'normal',
                          wordBreak: 'break-word',
                          fontSize: '0.8rem',
                          lineHeight: 1.2,
                          maxWidth: '200px', }}>
                          {errorsRegister.email?.message}
                        </div>
                        ) : undefined}
                      style={{ width: '100%', maxWidth: '300px' }}
                      label="Email"
                      placeholder="Entrez un mail valide"
                      mb="sm"
                      size='xl'
                      required
                    />
                    <PasswordInput
                      {...register("password")}
                      error={errorsRegister.password ?(
                      <div 
                      style={{ whiteSpace: 'normal',
                        wordBreak: 'break-word',
                        fontSize: '0.8rem',
                        lineHeight: 1.2,
                        maxWidth: '200px', }}>
                        {errorsRegister.password?.message}
                      </div>
                      ) : undefined}
                      style={{ width: '100%', maxWidth: '300px' }}
                      label="Mot de passe"
                      placeholder="********"
                      type="password"
                      mb="md"
                      size='xl'
                      required
                    />
                    <PasswordInput
                      {...register("confirmPassword")}
                      error={errorsRegister.confirmPassword ? (
                        <div 
                        style={{ whiteSpace: 'normal',
                          wordBreak: 'break-word',
                          fontSize: '0.8rem',
                          lineHeight: 1.2,
                          maxWidth: '200px', }}>
                          {errorsRegister.confirmPassword?.message}
                        </div>
                        ) : undefined}
                      style={{ width: '100%', maxWidth: '300px' }}
                      label="Confirmer le mot de passe"
                      placeholder="********"
                      type="password"
                      mb="md"
                      size='xl'
                      required
                    />
                    <Button  color="orange" radius="xl" size="xl" type="submit" mt={"md"} loading={isRegisterLoading}>
                      Inscription
                    </Button>
                  </Flex>
                </>
                )}

              </form>
            </Paper>
          </Flex>
        </Grid.Col>
        <Modal
              opened={forgotModalOpen}
              onClose={() => setForgotModalOpen(false)}
              title="Réinitialisation du mot de passe"
            >
              <Text mb="sm">Entrez votre email pour recevoir un lien de réinitialisation :</Text>
              <TextInput
                value={email}
                onChange={(e) => setEmail(e.currentTarget.value)}
                placeholder="Votre email"
                mb="sm"
              />
              {successMessage && <Text color="green" mb="sm">{successMessage}</Text>}
              {errorMessage && <Text color="red" mb="sm">{errorMessage}</Text>}
              <Button onClick={handleForgotPassword} color="orange" w="100%" loading={isForgotLoading}>Envoyer le lien</Button>
            </Modal>

        {/* Colonne droite */}
        <Grid.Col span={6}>
          <Flex
            align="center"
            justify="center"
            direction="column"
            style={{
              height: "100vh",
              width: "100%",
              backgroundImage: "url(/public/img/salad-2756467_1920.jpg)",
              backgroundSize: "cover",
            }}
          >
            <Paper
              p="xl"
              shadow="lg"
              radius="md"
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.8)",
              }}
            >
              <Flex align="center" justify="center" direction="column">
                <Text mb={20} size="xl" color="white">
                  Vous n'êtes pas encore inscrit ?
                </Text>
                <Button variant="outline" color="orange" size="lg" radius="xl" onClick={() => setFormPosition("right")}>
                  Inscrivez vous
                </Button>
              </Flex>
            </Paper>
          </Flex>
        </Grid.Col>
      </Grid>
    </Container>
    )}

    {isMobile && (
    <Container
    fluid
    p={0}
    style={{
      height: "100vh",
      backgroundImage: "url('/public/img/meal-2834549_1920.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
    >
      <Paper
        p="xl"
        shadow="lg"
        radius="md"
        style={{
          width: "90%",
          maxWidth: 400,
          backgroundColor: "rgba(255,255,255,0.95)",
        }}
      >
        <Flex direction="column" align="center">
          <Text mb="md" size="xl" fw={700}>
            {formPosition === "left" ? "Connexion" : "Inscription"}
          </Text>

          {errorMessage && (
            <Paper p="sm" mb="md" style={{ backgroundColor: "#ffe6e6", width: "100%", textAlign: "center" }}>
              <Text color="red">{errorMessage}</Text>
            </Paper>
          )}

          <form
            style={{ width: "100%" }}
            onSubmit={formPosition === "left" ? handleLoginSubmit(onSubmitLogin) : handleRegisterSubmit(onSubmitRegister)}
          >
            {formPosition === "left" ? (
              <>
                <TextInput {...loginRegister("identifier")} label="Nom d'utilisateur" mb="sm" w="100%" error={errorsLogin.identifier?.message} />
                <PasswordInput {...loginRegister("password")} label="Mot de passe" mb="md" w="100%" error={errorsLogin.password?.message} />
                <Button type="submit" w="100%" color="orange" radius="xl" loading={isLoginLoading}>
                  Connexion
                </Button>
                <Text
                  mt="sm"
                  size="sm"
                  style={{ cursor: "pointer", textDecoration: "underline", color: "orange", textAlign: "center" }}
                  onClick={() => setForgotModalOpen(true)}
                >
                  Mot de passe oublié ?
                </Text>
              </>
            ) : (
              <>
                <TextInput {...register("username")} label="Nom d'utilisateur" mb="sm" w="100%" error={errorsRegister.username?.message} />
                <TextInput {...register("email")} label="Email" mb="sm" w="100%" error={errorsRegister.email?.message} />
                <PasswordInput {...register("password")} label="Mot de passe" mb="md" w="100%" error={errorsRegister.password?.message} />
                <PasswordInput {...register("confirmPassword")} label="Confirmer le mot de passe" mb="md" w="100%" error={errorsRegister.confirmPassword?.message} />
                <Button type="submit" w="100%" color="orange" radius="xl" loading={isRegisterLoading}>
                  Inscription
                </Button>
              </>
            )}
          </form>

          <Text
            mt="md"
            size="sm"
            style={{ cursor: "pointer", color: "orange", textAlign: "center" }}
            onClick={() => setFormPosition(formPosition === "left" ? "right" : "left")}
          >
            {formPosition === "left"
              ? "Pas encore inscrit ? Inscrivez-vous"
              : "Déjà inscrit ? Connectez-vous"}
          </Text>
        </Flex>

        {/* Modal Mot de passe oublié */}
        <Modal opened={forgotModalOpen} onClose={() => setForgotModalOpen(false)} title="Réinitialisation du mot de passe">
          <Text mb="sm">Entrez votre email pour recevoir un lien de réinitialisation :</Text>
          <TextInput value={email} onChange={(e) => setEmail(e.currentTarget.value)} placeholder="Votre email" mb="sm" />
          {successMessage && <Text color="green" mb="sm">{successMessage}</Text>}
          {errorMessage && <Text color="red" mb="sm">{errorMessage}</Text>}
          <Button onClick={handleForgotPassword} color="orange" w="100%" loading={isForgotLoading}>
            Envoyer le lien
          </Button>
        </Modal>
      </Paper>
    </Container>
    )}
</>
)}