import {
    Anchor,
    Button,
    Checkbox,
    Container,
    Group,
    Paper,
    PasswordInput,
    Text,
    TextInput,
    Title,
  } from '@mantine/core';
import classes from './Login.module.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormData } from "../../api/lib/validations/FormSchemas";
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../api/contexts/AuthContext';
import { LoginCredentials } from '../../api/types/User.types';
import { RoleEnum } from '../../api/types';
  
  export function Login() {

    const { login } = useAuth();
    const navigate = useNavigate();

    const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm<LoginFormData>({
      resolver: zodResolver(loginSchema),
      mode: "onBlur",
    });

    const onSubmit = async (data: LoginFormData) => {
      const isEmail = data.identifier.includes('@');
      const payload: LoginCredentials = isEmail
        ? { email: data.identifier, password: data.password }
        : { username: data.identifier, password: data.password };
    
      try {
        const response = await login(payload);
        console.log("Réponse du login :", response);  
    
        localStorage.setItem('jwtToken', response.access_token);
    
        
        const userInfo = response.user_info;
        if (userInfo) {
          console.log("Utilisateur récupéré :", userInfo);
          console.log("Rôles de l'utilisateur :", userInfo.roles);
    
          
          if (userInfo.roles && userInfo.roles.includes("ROLE_ADMIN")) {
            navigate('/dashboard');
          } else {
            navigate('/');
          }
        } else {
          console.error("L'utilisateur est manquant dans la réponse.");
          alert("Erreur de connexion : utilisateur manquant dans la réponse.");
        }
      } catch (error) {
        console.error("Erreur de connexion", error);
        alert("Identifiants invalides ou erreur de connexion.");
      }
    };
    

    return (
      <div className={classes.backgroundLogin}>
        <Container className={classes.containerLogin}>
    
          <Paper p={30} mt={30} className={classes.cardLogin}>
            <Title c="white" ta="center" className={classes.title}>
              Prêt à Cuisiner ?
            </Title>
            <Text c="white" size="sm" ta="center" mt={5}>
              Vous n'avez pas de compte ?{' '}
              <Link to={"/register"} style={{ textDecoration: 'none' }} >
                <Anchor size="sm" component="button" classNames={{ root: classes.linkLogin }}>
                  Créer un compte
                </Anchor>
              </Link>
            </Text>
            <form onSubmit={handleSubmit(onSubmit)}>
              <TextInput    
                label="Username / Email"
                placeholder="you@mantine.dev"
                classNames={{ label: classes.labelLogin, input: classes.inputLogin }}
                {...register("identifier")}
                error={errors.identifier?.message}
                
                mt="md"  />
              <PasswordInput     
                label="Password"
                placeholder="Your password"
                classNames={{ label: classes.labelLogin, input: classes.inputLogin }}
                {...register("password")}
                error={errors.password?.message}
                
                mt="md" />
              <Group justify="space-between" mt="lg">
                <Checkbox label="Remember me" c="white"/>
                <Anchor component="button" size="sm" classNames={{ root: classes.linkLogin }}>
                  Forgot password?
                </Anchor>
              </Group>
              <Button type='submit' fullWidth mt="xl" variant='gradient' gradient={{ from: 'pink', to: 'yellow' }} classNames={{ root: classes.buttonLogin }}>
                Sign in
              </Button>
            </form>
          </Paper>
        </Container>
      </div>
    );
  }