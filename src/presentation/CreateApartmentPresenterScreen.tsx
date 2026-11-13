import { useState } from "react";
import { Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { HeaderComponent } from "@/components/Header/Header";
import { Button } from "@/components/Button/Button";
import { createApartmentUseCase } from "@/infrastructure/factories/authFactory";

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
} from "./CreateApartmentPresenterScreen.styles";

export const CreateApartmentPresenterScreen = () => {
  const navigation = useNavigation<any>();

  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreateApartment = async () => {
    const apartmentName = name.trim();

    if (!apartmentName) {
      Alert.alert("Atenção", "Informe o nome do apartamento.");
      return;
    }

    if (apartmentName.length > 100) {
      Alert.alert(
        "Atenção",
        "O nome deve possuir no máximo 100 caracteres.",
      );
      return;
    }

    if (isSubmitting) return;

    try {
      setIsSubmitting(true);

      await createApartmentUseCase.execute(apartmentName);

      navigation.replace("Dashboard");
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : "Não foi possível criar o apartamento.";

      Alert.alert("Erro ao criar apartamento", message);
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
        <Title>Crie seu apartamento</Title>

        <Subtitle>
          Escolha um nome para identificar o espaço que vocês vão organizar.
        </Subtitle>

        <Form>
          <FieldContainer>
            <Label>Nome do apartamento</Label>

            <Input
              placeholder="Ex.: República Apto 302"
              value={name}
              onChangeText={setName}
              maxLength={100}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={handleCreateApartment}
            />

            <HelperText>
              Você poderá organizar as tarefas e convidar outras pessoas
              depois.
            </HelperText>
          </FieldContainer>
        </Form>

        <ButtonContainer>
          <Button
            title={isSubmitting ? "Criando..." : "Criar apartamento"}
            variant="filled"
            onPress={handleCreateApartment}
          />
        </ButtonContainer>
      </Content>
    </Container>
  );
};