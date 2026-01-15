import { Burger, Group, Button } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import classes from './Dashboardheader.module.css';
import LogoFs from '../logo';
import { Link } from 'react-router-dom';



export function DashBoardHeader() {
  const [opened, { toggle }] = useDisclosure(false);

  

    


  return (
    <header className={classes.header}>
        <div className={classes.inner}>
          <LogoFs type="white" size={80} />
          <Group gap={5} visibleFrom="sm">
          </Group>
          <Link to={'/'}>
            <Button variant="gradient" gradient={{ from: 'pink', to: 'yellow' }}>Retour Acceuil</Button>
          </Link>
          <Burger opened={opened} onClick={toggle} size="sm" hiddenFrom="sm" />
        </div>
    </header>
  );
}