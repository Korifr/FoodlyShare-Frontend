import {
    Flex,
    Box
  } from '@mantine/core';
import LogoFs from '../../components/logo'
import { ForgotPassword } from '../../components/Auth/ForgotPassword';




export function ResetPassword() {



  
  return (

  <>
    <Box>
      <LogoFs type='logo' size={80}/>
    </Box>

    <Flex justify="center" direction="column" align="center" style={{ minHeight: '80vh' }}>
      <Box>
        <ForgotPassword/>  
      </Box>
    </Flex>
  </>

)


}