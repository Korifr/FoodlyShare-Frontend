import { Card, Avatar, Text, Flex, Rating, Grid,} from "@mantine/core";


const reviewData = [
    {
        id: 1,
        username: "FoodlyShare",
        avatar: "https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-7.png",
        review: "FoodlyShare est une plateforme incroyable pour partager et découvrir des recettes délicieuses !",
    },
    {
        id: 2,
        username: "ChefGourmet",
        avatar: "https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-7.png",
        review: "J'adore la communauté de FoodlyShare, elle est pleine de passionnés de cuisine !",
    },
];

export function ReviewCard() {
    return (
        <>
        <Text 
            mt={70}
            fw={700} 
            mb={20}
            ta="center"
            style={{
                fontSize: '2rem',
                lineHeight: 1.2,
                color: '#333',
            }}
            >
            Avis des utilisateurs
            </Text>
        <Grid justify="center" align="center" mt={50} mb={50} gutter={"lg"}>
            <Grid.Col span={"content"}>
            <Card withBorder padding="lg" radius="md" w={450} h={250} shadow="xs" >
                <Flex align={"center"} justify="space-between" mb="md">
                    <Avatar src={reviewData[0].avatar} radius="100%" mr={"md"} size={70} />
                    <Flex direction="column" justify="center" >
                        <Text size="lg" w={500}>{reviewData[0].username}</Text>
                        <Rating defaultValue={5} count={5} size="md" color="orange" />
                    </Flex>
                </Flex>

                <Card.Section p={"lg"}>
                    <Text>{reviewData[0].review}</Text>
                </Card.Section>
            </Card>
            </Grid.Col>
            <Grid.Col span={"content"}>
            <Card withBorder padding="lg" radius="md" w={450} h={250} shadow="xs" >
                <Flex align={"center"} justify="space-between" mb="md">
                    <Avatar src={reviewData[1].avatar} radius="100%" mr={"md"} size={70} />
                    <Flex direction="column" justify="center" >
                        <Text size="lg" w={500}>{reviewData[1].username}</Text>
                        <Rating defaultValue={5} count={5} size="md" color="orange" />
                    </Flex>
                </Flex>

                <Card.Section p={"lg"}>
                    <Text>{reviewData[1].review}</Text>
                </Card.Section>
            </Card>
            </Grid.Col>
        </Grid>
        </>
    )
}