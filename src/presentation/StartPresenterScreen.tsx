import { useNavigation } from "@react-navigation/native"

import { Button } from "@/components/Button/Button"

import BannerImg from "@/assets/png/banner.jpeg"

import {
  Container,
  Banner,
  Content,
  Title,
  Subtitle,
  ButtonsContainer,
} from "./StartPresenterScreen.styles"

export const StartPresenterScreen = () => {
  const navigation = useNavigation()

  return (
    <Container>
      <Banner
        source={BannerImg}
        resizeMode="cover"
      />

      <Content>
        <Title>
          Uma casa organizada começa aqui!
        </Title>

        <Subtitle>
          Divida as tarefas, organize a rotina e mantenha tudo em ordem.
        </Subtitle>

        <ButtonsContainer>
          <Button
            title="Cadastre-se"
            variant="filled"
            onPress={() => navigation.navigate("Register")}
          />

          <Button
            title="Já tem uma conta? Entre"
            variant="outline"
            onPress={() => navigation.navigate("Login")}
          />
        </ButtonsContainer>
      </Content>
    </Container>
  )
}