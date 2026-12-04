import { useNavigation } from "@react-navigation/native"

import { Button } from "@/components/Button/Button"

import BannerImg from "@/assets/png/taskio-logo.png"

import {
  Container,
  Content,
  Title,
  Subtitle,
  ButtonsContainer,
  Banner,
} from "./StartPresenterScreen.styles"

export const StartPresenterScreen = () => {
  const navigation = useNavigation<any>()

  return (
    <Container>
      <Banner source={BannerImg} />

      <Content>
        <Title>Menos tarefas, mais tempo para você!</Title>

        <Subtitle>
          Organize as tarefas da casa, divida responsabilidades e acompanhe tudo em um só lugar.
        </Subtitle>

        <ButtonsContainer>
          <Button
            title="Criar minha conta"
            variant="filled"
            onPress={() => navigation.navigate("Register")}
          />

          <Button
            title="Já tenho uma conta"
            variant="outline"
            onPress={() => navigation.navigate("Login")}
          />
        </ButtonsContainer>
      </Content>
    </Container>
  )
}