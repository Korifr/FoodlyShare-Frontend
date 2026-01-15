import {
    Button,
    Container,
    Group,
    Paper,
    PasswordInput,
    TextInput,
    Title,
    
} from '@mantine/core';
import classes from './Register.module.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterFormData } from "../../api/lib/validations/FormSchemas";
import { useNavigate} from 'react-router-dom';
import { useAuth } from '../../api/contexts/AuthContext';

  
  export function Register() {

    const { register: registerUser } = useAuth();
    const navigate = useNavigate();

    const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm<RegisterFormData>({
      resolver: zodResolver(registerSchema),
      mode: "onBlur",
    });

    const onSubmit = async (data: RegisterFormData) => {
      try {
        const response = await registerUser(data); 
        console.log("Utilisateur inscrit avec succès :", response);
        navigate('/');
      } catch (error) {
        console.error("Erreur d'inscription :", error);
        alert("Une erreur est survenue lors de l'inscription. Veuillez réessayer.");
      }
    };

    return (
      <div className={classes.backgroundRegister}>
        <Container className={classes.containerRegister}>
    
          <Paper p={30} mt={30} className={classes.cardRegister}>
            <Title c="white" ta="center" className={classes.title}>
              Bienvenue dans la FoodlyShare
            </Title>
            <form onSubmit={handleSubmit(onSubmit)}>
              <TextInput label="Username" placeholder="you@mantine.dev" classNames={{label: classes.labelRegister, input: classes.inputRegister}} {...register("username")} error={errors.username?.message} mt="md"  />
              <TextInput label="Email" placeholder="you@mantine.dev" classNames={{label: classes.labelRegister, input: classes.inputRegister}}  {...register("email")} error={errors.email?.message}  mt="md"  />
              <PasswordInput label="Password" placeholder="Your password" classNames={{label: classes.labelRegister, input: classes.inputRegister}} {...register("password")} error={errors.password?.message}  mt="md" />
              <PasswordInput label="Confirm your Password" placeholder="Confirm Your password" classNames={{label: classes.labelRegister, input: classes.inputRegister}}   {...register("confirmPassword")} error={errors.confirmPassword?.message} mt="md" />
              <Group justify="space-between" mt="lg">
              </Group>
                <Button variant='gradient' gradient={{ from: 'pink', to: 'yellow' }} type="submit" fullWidth mt="xl" classNames={{ root: classes.buttonRegister }} >
                  Sign Up
                </Button>

            </form>
          </Paper>
        </Container>
      </div>
    );
  }