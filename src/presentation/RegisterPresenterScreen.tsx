import { useState } from "react";
import { Alert, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { HeaderComponent } from "@/components/Header/Header";
import { Button } from "@/components/Button/Button";
import {
  registerUseCase,
  loginUseCase,
  getMyApartmentUseCase,
} from "@/infrastructure/factories/authFactory";
import { ApiError } from "@/infrastructure/api/api";
import theme from "@/theme/lightTheme";

import {
  Container,
  Content,
  Title,
  Subtitle,
  Form,
  FieldContainer,
  Label,
  Input,
  ButtonContainer,
  PasswordInput,
  PasswordInputContainer,
} from "./RegisterPresenterScreen.styles";

export const RegisterPresenterScreen = () => {
  const navigation = useNavigation<any>();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedName || !normalizedEmail || !password) {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        "Atenção",
        "A senha deve ter pelo menos 8 caracteres.",
      );
      return;
    }

    try {
      setIsLoading(true);

      await registerUseCase.execute({
        name: normalizedName,
        email: normalizedEmail,
        password,
      });

      await loginUseCase.execute({
        email: normalizedEmail,
        password,
      });

      const apartment = await getMyApartmentUseCase.execute();

      if (apartment) {
        navigation.replace("Dashboard");
      } else {
        navigation.replace("ApartmentSetup");
      }
    } catch (error) {
      let message = "Não foi possível realizar o cadastro. Tente novamente.";

      if (error instanceof ApiError) {
        if (error.status === 409) {
          message = "Este e-mail já está cadastrado.";
        } else if (error.status === 400) {
          message = error.message;
        } else {
          message = error.message;
        }
      } else if (error instanceof Error) {
        message = error.message;
      }

      Alert.alert("Erro ao cadastrar", message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container>
      <HeaderComponent
        onPress={() => navigation.goBack()}
        title=""
      />

      <Content>
        <Title>Vamos começar?</Title>
        <Subtitle>Leva menos de 1 minuto.</Subtitle>

        <Form>
          <FieldContainer>
            <Label>Como podemos te chamar?</Label>

            <Input
              placeholder="Maria da Silva"
              value={name}
              onChangeText={setName}
              placeholderTextColor={`${theme.colors.black}99`}
              autoCapitalize="words"
              autoCorrect={false}
              autoComplete="name"
              returnKeyType="next"
              editable={!isLoading}
            />
          </FieldContainer>

          <FieldContainer>
            <Label>E-mail</Label>

            <Input
              placeholder="maria@exemplo.com"
              value={email}
              onChangeText={setEmail}
              placeholderTextColor={`${theme.colors.black}99`}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              returnKeyType="next"
              editable={!isLoading}
            />
          </FieldContainer>

          <FieldContainer>
            <Label>Crie uma senha</Label>

            <PasswordInputContainer>
              <PasswordInput
                placeholder="Digite sua senha"
                value={password}
                onChangeText={setPassword}
                placeholderTextColor={`${theme.colors.black}99`}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="new-password"
                returnKeyType="done"
                editable={!isLoading}
                onSubmitEditing={handleRegister}
              />

              <Pressable
                onPress={() => setShowPassword((current) => !current)}
                hitSlop={10}
                disabled={isLoading}
                accessibilityRole="button"
                accessibilityLabel={
                  showPassword ? "Ocultar senha" : "Mostrar senha"
                }
              >
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={22}
                  color={theme.colors.black}
                />
              </Pressable>
            </PasswordInputContainer>
          </FieldContainer>
        </Form>

        <ButtonContainer>
          <Button
            title={isLoading ? "Cadastrando..." : "Cadastrar"}
            variant="filled"
            onPress={handleRegister}
            disabled={isLoading}
          />
        </ButtonContainer>
      </Content>
    </Container>
  );
};