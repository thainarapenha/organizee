import { useState } from "react";
import { Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { HeaderComponent } from "@/components/Header/Header";
import { Button } from "@/components/Button/Button";
import { joinApartmentUseCase } from "@/infrastructure/factories/authFactory";

import {
  Container,
  Content,
  Title,
  Subtitle,
  Form,
  FieldContainer,
  Label,
  Input,
  HelperText,
  ButtonContainer,
  InfoContainer,
  InfoText,
} from "./JoinApartmentPresenterScreen.styles";
import theme from "@/theme/lightTheme";

export const JoinApartmentPresenterScreen = () => {
  const navigation = useNavigation<any>();

  const [inviteCode, setInviteCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleJoinApartment = async () => {
    const code = inviteCode.trim().toUpperCase();

    if (!code) {
      Alert.alert("Atenção", "Informe o código de convite.");
      return;
    }

    if (code.length !== 8) {
      Alert.alert(
        "Código inválido",
        "O código de convite deve possuir 8 caracteres.",
      );
      return;
    }

    if (isSubmitting) return;

    try {
      setIsSubmitting(true);

      await joinApartmentUseCase.execute(code);

      navigation.replace("Dashboard");
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : "Não foi possível entrar no apartamento.";

      Alert.alert("Erro ao entrar", message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container>
      <HeaderComponent
        onPress={() => navigation.goBack()}
        title=""
      />

      <Content>
        <Title>Entre em um apartamento</Title>

        <Subtitle>
          Digite o código de convite que alguém do apartamento compartilhou
          com você.
        </Subtitle>

        <Form>
          <FieldContainer>
            <Label>Código de convite</Label>

            <Input
              placeholder="Ex.: ABC12345"
              value={inviteCode}
              onChangeText={(value) =>
                setInviteCode(
                  value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase(),
                )
              }
              maxLength={8}
              autoCapitalize="characters"
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={handleJoinApartment}
            />

            <HelperText>
              O código deve possuir 8 caracteres.
            </HelperText>
          </FieldContainer>
        </Form>

        <InfoContainer>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={theme.colors.secondary}
          />

          <InfoText>
            Peça o código de convite a alguém que já participa do
            apartamento.
          </InfoText>
        </InfoContainer>

        <ButtonContainer>
          <Button
            title={isSubmitting ? "Entrando..." : "Entrar no apartamento"}
            variant="filled"
            onPress={handleJoinApartment}
          />
        </ButtonContainer>
      </Content>
    </Container>
  );
};