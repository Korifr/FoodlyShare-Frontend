import { Footer } from '../../components/Footer/Footer';
import { Header } from '../../components/Header/Header';

import { Box } from '@mantine/core';
import { AllRecipesList } from '../../components/Recipe/AllRecipesList';

import classes from "./Recipe.module.css"

export function AllRecipes() {
    return (
        <>
        <Box>
            <Header />
        </Box>

        <Box className={classes.container} mt={50}>
                <AllRecipesList/>
        </Box>
            
        <Box>
            <Footer />
        </Box>
        </>
        
    );
}