import { Footer } from '../../components/Footer/Footer';
import { Header } from '../../components/Header/Header';
import { Recipe } from '../../components/Recipe/Recipe';

import { Box } from '@mantine/core';


export function RecipePage() {
    return (
        <>
        <Box>
            <Header />
        </Box>

        <Box>
            <Recipe />
        </Box>
            
        <Box>
            <Footer />
        </Box>
        </>
        
    );
}
