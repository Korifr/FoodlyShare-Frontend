import { Footer } from '../../components/Footer/Footer';
import { Header } from '../../components/Header/Header';

import { Box } from '@mantine/core';
import { RecipesList } from '../../components/Recipe/RecipeList';

import classes from "./Recipe.module.css"

export function RecipesListPage() {
    return (
        <>
        <Box>
            <Header />
        </Box>

        <Box className={classes.container} mt={50}>
                <RecipesList/>
        </Box>
            
        <Box>
            <Footer />
        </Box>
        </>
        
    );
}