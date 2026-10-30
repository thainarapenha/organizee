import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import {
  Container,
  ScrollContainer,
  Content,
  Title,
  Subtitle,
  OptionsContainer,
  OptionCard,
  IconContainer,
  OptionContent,
  OptionTitle,
  OptionDescription,
  OptionFooter,
  OptionAction,
} from "./ApartmentSetupPresenterScreen.styles";
import theme from "@/theme/lightTheme";

export const ApartmentSetupPresenterScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <Container>
      <ScrollContainer>
        <Content>
          <Title>Vamos organizar sua casa?</Title>

          <Subtitle>
            Para começar, escolha como deseja participar de um apartamento.
          </Subtitle>

          <OptionsContainer>
            <OptionCard
              onPress={() => navigation.navigate("CreateApartment")}
              accessibilityRole="button"
            >
              <IconContainer variant="create">
                <Ionicons
                  name="home-outline"
                  size={28}
                  color={theme.colors.black}
                />
              </IconContainer>

              <OptionContent>
                <OptionTitle>Criar apartamento</OptionTitle>

                <OptionDescription>
                  Crie um novo apartamento e convide outras pessoas para
                  organizar as tarefas juntos.
                </OptionDescription>

                <OptionFooter>
                  <OptionAction>Começar</OptionAction>

                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color={theme.colors.black}
                  />
                </OptionFooter>
              </OptionContent>
            </OptionCard>

            <OptionCard
              onPress={() => navigation.navigate("JoinApartment")}
              accessibilityRole="button"
            >
              <IconContainer variant="join">
                <Ionicons
                  name="people-outline"
                  size={28}
                  color={theme.colors.white}
                />
              </IconContainer>

              <OptionContent>
                <OptionTitle>Entrar em apartamento</OptionTitle>

                <OptionDescription>
                  Já recebeu um código de convite? Utilize-o para entrar em
                  um apartamento existente.
                </OptionDescription>

                <OptionFooter>
                  <OptionAction>Inserir código</OptionAction>

                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color={theme.colors.black}
                  />
                </OptionFooter>
              </OptionContent>
            </OptionCard>
          </OptionsContainer>
        </Content>
      </ScrollContainer>
    </Container>
  );
};