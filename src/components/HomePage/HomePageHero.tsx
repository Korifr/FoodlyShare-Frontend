import { Button, Container, Text, Title } from '@mantine/core';
import classes from './HomePageHero.module.css';
import { Link } from 'react-router-dom';

import { useAuth } from '../../api/hooks/useAuth';




export function HomePageHero() {
  
  const { user } = useAuth();
  
  return (
    <div className={classes.root}>
      <Container size="lg">
        <div className={classes.inner}>
          <div className={classes.content}>
            <Title className={classes.title}>
              <Text
                component="span"
                inherit
                variant="gradient"
                gradient={{ from: 'pink', to: 'yellow' }}
              >
                Partagez,
              </Text>{' '}
              <Text
                component="span"
                inherit
                variant="gradient"
                gradient={{ from: 'pink', to: 'yellow' }}
              >
                découvrez,
              </Text>{' '}
              <Text
                component="span"
                inherit
                variant="gradient"
                gradient={{ from: 'pink', to: 'yellow' }}
              >
                savourez
              </Text>{' '}
            </Title>

            <Text className={classes.description} mt={30}>
            Partagez vos meilleures recettes, découvrez celles des autres, et savourez la cuisine du monde depuis votre cuisine.
            </Text>
        
            {user ?
            <>
            <Link to={'/recipe'}>
              <Button
              variant="gradient"
              gradient={{ from: 'pink', to: 'yellow' }}
              size="xl"
              className={classes.control}
              mt={40}
              >
              voir les recettes
              </Button>
            </Link>
            </>
            : 
            <>
            <Link to={'/register'}>
              <Button
              variant="gradient"
              gradient={{ from: 'pink', to: 'yellow' }}
              size="xl"
              className={classes.control}
              mt={40}
              >
              Inscrivez-vous
              </Button>
            </Link>
            </>
            }

          </div>
        </div>
      </Container>
    </div>
  );
}