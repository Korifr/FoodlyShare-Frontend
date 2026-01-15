import { Footer } from '../../components/Footer/Footer';
import { Header } from '../../components/Header/Header';
import classes from './HomePage.module.css';
import { Box, Text, Flex, Button, Notification } from '@mantine/core';
import { HomePageHero } from '../../components/HomePage/HomePageHero';
import { RecipesList } from '../../components/Recipe/RecipeList';
import { ReviewCard } from '../../components/HomePage/ReviewCard';
import { EmailFix } from '../../components/Button/EmailFix';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../api/hooks/useAuth';
import { useEffect, useState } from 'react';


export function HomePage() {

    const { user } = useAuth();
    const location = useLocation();
    const [showRegistrationAlert, setShowRegistrationAlert] = useState(false);

    useEffect(() => {
        if(location.state?.registrationSuccess) {
            setShowRegistrationAlert(true);

            const timer = setTimeout(() => setShowRegistrationAlert(false), 25000);

            return () => clearTimeout(timer);
        }
    }, [location.state]);

    return (
        <>
        {showRegistrationAlert && (
            <Flex justify="center" align="center" mb={20} mt={20}>
                <Notification
                    icon="✅"
                    color="green"
                    title="Inscription réussie !"
                    onClose={() => setShowRegistrationAlert(false)}
                    style={{ position: 'fixed', zIndex: 9999 }}
                >
                    Un email de confirmation a été envoyé.
                </Notification>
            </Flex>
        )}
        <Box>
            <Header />
        </Box>

        <Box>
            <HomePageHero />
        </Box>

        <Box>
            <Text 
            mt={50}
            fw={700} 
            mb={20}
            ta="center"
            style={{
                fontSize: '2rem',
                lineHeight: 1.2,
                color: '#333',
            }}
            >
            Les dernières recettes du moment
            </Text>
        </Box>

        <Box className={classes.container} mt={50}>
            <RecipesList/>
        </Box>

        <Box>
            <Flex 
            align={'center'}
            justify={'center'}
            >
            <Link to ="/recipes" style={{ textDecoration: 'none', marginTop: '20px' }}>
                    <Button variant="gradient" gradient={{ from: 'pink', to: 'yellow' }} mt={20} size='xl' radius={'xl'}>Voir plus</Button>
                </Link>
            </Flex>
        </Box>

        {!user && (
        <Box>
            <ReviewCard/>
        </Box>
        )}


            
        <Box>
            <Footer />
        </Box>
        <Box>
            <EmailFix/>
        </Box>
        </>
        
    );
}




