import { Footer } from '../../components/Footer/Footer';
import { Header } from '../../components/Header/Header';
import { CreateRecipe } from '../../components/Recipe/CreateRecipe';

import { Box } from '@mantine/core';


export function CreateRecipePage() {
    return (
        <>
        <Box>
            <Header />
        </Box>

        <Box>
            <CreateRecipe />
        </Box>
            
        <Box>
            <Footer />
        </Box>
        </>
        
    );
}
