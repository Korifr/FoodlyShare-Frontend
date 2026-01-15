import {
    IconChevronDown,
    IconSalad,
    IconMeat,
    IconIceCream2,
    IconSoup,
    IconSausage,
    IconCoffee,
    IconMoonStars,
    IconSun,
    IconLogout
  } from '@tabler/icons-react';
import {
    Box,
    Burger,
    Button,
    Center,
    Collapse,
    Divider,
    Drawer,
    Group,
    HoverCard,
    ScrollArea,
    SimpleGrid,
    Text,
    ThemeIcon,
    UnstyledButton,
    useMantineTheme,
    Switch,
    Flex,
  } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import classes from './Header.module.css';
import LogoFs from '../logo';
import { Link } from 'react-router-dom';
import ThemeSwitch from '../Button/ThemeSwitch';
import { useTheme } from '../../api/contexts/ThemeContext';
import { useAuth } from '../../api/hooks/useAuth';
import { useNavigate } from 'react-router-dom';

  
const toUrlSlug = (title: string) => {
  return encodeURIComponent(title.replace(/\s+/g, '-')); 
};

  
  const mockdata = [
    {
      icon: IconSalad,
      title: 'Entrées',
      link: '/recipes?category=Entrée',
    },
    {
      icon: IconMeat,
      title: 'Plats principaux',
      link: `/recipes?category=${toUrlSlug("Plat Principal")}`,
    },
    {
      icon: IconIceCream2,
      title: 'Desserts',
      link: '/recipes?category=Dessert',
    },
    {
      icon: IconSoup,
      title: 'Soupes & Veloutés	',
    },
    {
      icon: IconSausage,
      title: 'Snacks & Apéros	',
      link: '/recipes?category=Apéritif',
    },
    {
      icon: IconCoffee,
      title: 'Petits-déjeuners / brunch',
    },
  ];

  export const countryCuisineData = [
    { title: 'Cuisine italienne',
      icon: "https://hatscripts.github.io/circle-flags/flags/it.svg",
      link: `/recipes?country=${toUrlSlug("Italie")}`
    },
    { title: 'Cuisine japonaise',
      icon: "https://hatscripts.github.io/circle-flags/flags/jp.svg",
      link: '/recipes?country=Japon'
    },
    { title: 'Cuisine marocaine',
      icon: "https://hatscripts.github.io/circle-flags/flags/ma.svg",
      link: '/recipes?country=Maroc'
    },
    { title: 'Cuisine indienne',
      icon: "https://hatscripts.github.io/circle-flags/flags/in.svg",
      link: '/recipes?country=Inde'
    },
    { title: 'Cuisine française',
      icon: "https://hatscripts.github.io/circle-flags/flags/fr.svg",
      link: '/recipes?country=France'
    },
    { title: 'Cuisine américaine',
      icon: "https://hatscripts.github.io/circle-flags/flags/us.svg",
      link: '/recipes?country=Etats-Unis'
    },
  ];
  
  export function Header() {
    const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);
    const [linksOpened, { toggle: toggleLinks }] = useDisclosure(false);
    const [countryOpened, { toggle: toggleCountry }] = useDisclosure(false);
    const theme = useMantineTheme();
    const { theme: currentTheme } = useTheme(); // marche pas
    const { user, logout } = useAuth();
    const navigate = useNavigate();
  
    const links = mockdata.map((item) => (
      <UnstyledButton className={classes.subLink} key={item.title}>
        <Group wrap="nowrap" align="flex-start">
          <ThemeIcon size={34} variant="default" radius="md">
            <item.icon size={30} color={theme.colors.orange[6]} />
          </ThemeIcon>
          <div>
            {item.link ? (
              <Link to={item.link} style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" fw={500}>{item.title}</Text>
              </Link>
            ) : (
              <Text size="sm" fw={500}>{item.title}</Text>
            )}
          </div>
        </Group>
      </UnstyledButton>
    ));

    const country = countryCuisineData.map((item) => (
      <UnstyledButton className={classes.subLink} key={item.title}>
        <Group wrap="nowrap" align="flex-start">
          <ThemeIcon size={34} variant="subtle">
            <img src={item.icon} width={30} height={30} />
          </ThemeIcon>
          <div>
            <Link to={item.link || '/recipes'} style={{ textDecoration: 'none', color: 'inherit' }}>
            <Text size="sm" fw={500}>
              {item.title}
            </Text>
            </Link>
          </div>
        </Group>
      </UnstyledButton>
    ))

    const isAdmin = user?.roles?.includes("ROLE_ADMIN");

    const handleLogout = async () => {
      try {
        await logout();
        console.log('Deconnexion effectuée avec succès');
        navigate('/login');
      } catch (error) {
        console.error('Erreur lors de la deconnexion', error);
      }
    };

  
    return (
      <Box>
        <header className={`${classes.header} ${currentTheme === 'dark' ? classes.darkTheme : classes.lightTheme}`}>
          <Group justify="space-between" h="100%">
            <LogoFs type='white' size={80} />
  
            <Group h="100%" gap={0} visibleFrom="sm">
              <Link to={'/'} style={{ textDecoration: 'none', height: '100%' }}>
                <a href="#" className={classes.link}>
                  Acceuil
                </a>
              </Link>
              <HoverCard width={600} position="bottom" radius="md" shadow="md" withinPortal openDelay={100} closeDelay={20}>
                <HoverCard.Target>
                  <a href="#" className={classes.link}>
                    <Center inline>
                      <Box component="span" mr={5}>
                        Recettes
                      </Box>
                      <IconChevronDown size={16} color={theme.colors.orange[6]} />
                    </Center>
                  </a>
                </HoverCard.Target>
  
                <HoverCard.Dropdown style={{ overflow: 'hidden' }}>
                  <Group justify="space-between" px="md">
                    <Text fw={500}>Recettes</Text>
                  </Group>
  
                  <Divider my="sm" />
  
                  <SimpleGrid cols={2} spacing={0}>
                    {links}
                  </SimpleGrid>
  
                  <div className={classes.dropdownFooter}>
                    <Group justify="center">
                      <Link to={'/recipes'}>
                      <Button variant="default">Voir toutes les recettes</Button>
                      </Link>
                    </Group>
                  </div>
                </HoverCard.Dropdown>
              </HoverCard>

              <HoverCard width={600} position="bottom" radius="md" shadow="md" withinPortal openDelay={100} closeDelay={20}>
                <HoverCard.Target>
                  <a href="#" className={classes.link}>
                    <Center inline>
                      <Box component="span" mr={5}>
                        Pays
                      </Box>
                      <IconChevronDown size={16} color={theme.colors.orange[6]} />
                    </Center>
                  </a>
                </HoverCard.Target>
  
                <HoverCard.Dropdown style={{ overflow: 'hidden' }}>
                  <Group justify="space-between" px="md">
                    <Text fw={500}>Recettes</Text>
                  </Group>
  
                  <Divider my="sm" />
  
                  <SimpleGrid cols={2} spacing={0}>
                    {country}
                  </SimpleGrid>
  
                  <div className={classes.dropdownFooter}>
                    <Group justify="center">
                      <Link to={'/recipes'}>
                      <Button variant="default">Voir toutes les recettes</Button>
                      </Link>
                    </Group>
                  </div>
                </HoverCard.Dropdown>
              </HoverCard>

              <a href="#" className={classes.link}>
                A Propos
              </a>
            </Group>

  
            <Group visibleFrom="sm">
              <ThemeSwitch />
              {user ? (
                <>
                  <Link to={'/me'}>
                    <Button variant="default">Mon compte</Button>
                  </Link>
                  {isAdmin && (
                  <Link to={'/dashboard'}>
                    <Button variant="gradient" gradient={{ from: 'pink', to: 'yellow' }}>Dashboard</Button>
                  </Link>  
                  )}
              
                  <Link to={'/recipe/create'}>
                    <Button variant="gradient" gradient={{ from: 'pink', to: 'yellow' }}>Créer une recette</Button>
                  </Link>
                  <Link to={'/'}>
                    <Button variant="gradient" gradient={{ from: 'red', to: 'red' }} rightSection={<IconLogout />} onClick={handleLogout}>Déconnexion</Button>
                  </Link>
                </>
              ) : (
                <>

                <Link to={'/login'}>
                  <Button variant="default">Log in</Button>
                </Link>
                <Link to={'/register'}>
                  <Button variant="gradient" gradient={{ from: 'pink', to: 'yellow' }}>Sign up</Button>
                </Link>
              </>
              )}

              
            </Group>
  
            <Burger opened={drawerOpened} onClick={toggleDrawer} hiddenFrom="sm" />
          </Group>
        </header>
      
      
          <Drawer
            opened={drawerOpened}
            onClose={closeDrawer}
            size="100%"
            padding="md"
            title="FoodlyShare"
            hiddenFrom="sm"
            zIndex={1000000}
          >
          <Flex justify={"right"}>
            <Switch
            size="lg"
            color="dark.4"
            onLabel={<IconSun size={16} stroke={2.5} color="var(--mantine-color-yellow-4)" />}
            offLabel={<IconMoonStars size={16} stroke={2.5} color="var(--mantine-color-blue-6)" />}
            />
          </Flex>
          <ScrollArea h="calc(100vh - 80px" mx="-md">
            <Divider my="sm" />
            <Link to={'/'} style={{ textDecoration: 'none' }}>
              
              <a className={classes.link}>
              Acceuil
              </a>
              
            </Link>

            <UnstyledButton className={classes.link} onClick={toggleLinks}>
              <Center inline>
                <Box component="span" mr={5}>
                  Recettes
                </Box>
                <IconChevronDown size={16} color={theme.colors.blue[6]} />
              </Center>
            </UnstyledButton>
            <Collapse in={linksOpened}>{links}</Collapse>

            <UnstyledButton className={classes.link} onClick={toggleCountry}>
              <Center inline>
                <Box component="span" mr={5}>
                  Pays
                </Box>
                <IconChevronDown size={16} color={theme.colors.blue[6]} />
              </Center>
            </UnstyledButton>
            <Collapse in={countryOpened}>{country}</Collapse>

            <a href="#" className={classes.link}>
              A Propos
            </a>
  
            <Divider my="sm" />
              {user ? (
                <Group justify="center"  pb="xl" px="md">
                  <Link to={'/me'}>
                    <Button variant="default">Mon compte</Button>
                  </Link>
                  {isAdmin && (
                  <Link to={'/dashboard'}>
                    <Button variant="gradient" gradient={{ from: 'pink', to: 'yellow' }}>Dashboard</Button>
                  </Link>  
                  )}
                  <Link to={'/recipe/create'}>
                    <Button variant="gradient" gradient={{ from: 'pink', to: 'yellow' }}>Créer une recette</Button>
                  </Link>
                </Group>
              ) : (
                <Group justify="center"  pb="xl" px="md">
                <Link to={'/login'}>
                  <Button variant="default" >Log in</Button>
                </Link>
                <Link to={'/register'}>
                  <Button variant="gradient" gradient={{ from: 'pink', to: 'yellow' }}>Sign up</Button>
                </Link>
                </Group>
              )}

          </ScrollArea>
        </Drawer>
      </Box>
    );
  }