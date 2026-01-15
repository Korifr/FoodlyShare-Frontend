import { AppShell, AppShellHeader, AppShellNavbar, AppShellMain} from '@mantine/core';
import { DashBoardHeader } from "../../components/Dashboard/DashboardHeader";
import { NavbarSearch } from "../../components/Dashboard/NavbarSearch";
import { Outlet } from 'react-router-dom';


export function Dashboard() {
    return (
        <AppShell
        header={{ height: 90 }}      // Hauteur du header
        navbar={{ width: 250, breakpoint: 'sm' }}  // Largeur de la navbar
        padding="md"
      >
        <AppShellHeader>
          <DashBoardHeader />
        </AppShellHeader>
  
        <AppShellNavbar>
          <NavbarSearch />
        </AppShellNavbar>
  
        <AppShellMain>
        <Outlet />
        </AppShellMain>
      </AppShell>
    )
}