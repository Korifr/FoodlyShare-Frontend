import { Footer } from '../../components/Footer/Footer';
import { Header } from '../../components/Header/Header';
import { UserProfile } from '../../components/User/UserProfile';


import { Box } from '@mantine/core';


export function UserPage() {


    return (
    <>
    <Box>
        <Header/>
    </Box>

    <Box>
        <UserProfile/>
    </Box>

    <Box>
        <Footer/>
    </Box>
    </>
    )
}


