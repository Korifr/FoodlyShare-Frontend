import '@mantine/core/styles.css'; // Doit être avant les autres styles
import './App.css';
import { Router } from './Router';
import { ThemeProvider, useTheme } from './api/contexts/ThemeContext';
import { AuthProvider, } from './api/contexts/AuthProvider';
import { MantineProvider } from '@mantine/core';
import { lightTheme, darkTheme } from './theme/theme';
import { useAuth } from "./api/hooks/useAuth";
import { EmailFix } from "./components/Button/EmailFix";



const MantineWrapper = ({ children }: { children: React.ReactNode }) => {
  const { theme } = useTheme();
  const { user } = useAuth();

  const selectedTheme = theme === 'light' ? lightTheme : darkTheme;

  
  const mantineTheme = {
    ...selectedTheme,
    colorScheme: theme,
    globalStyles: true,
    normalizeCSS: true,
  };

  return (
    <MantineProvider theme={mantineTheme}>
      {children}
      {user && <EmailFix />}
    </MantineProvider>
  );
};



function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
          <MantineWrapper>
          <Router />
        </MantineWrapper>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
