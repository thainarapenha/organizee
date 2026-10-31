import { useState } from "react";
import { Alert, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { HeaderComponent } from "@/components/Header/Header";
import { Button } from "@/components/Button/Button";
import { loginUseCase, getMyApartmentUseCase } from "@/infrastructure/factories/authFactory";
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
  PasswordInputContainer,
  PasswordInput,
} from "./LoginPresenterScreen.styles";

export const LoginPresenterScreen = () => {
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password.trim()) {
      Alert.alert("Atenção", "Preencha o e-mail e a senha.");
      return;
    }

    try {
      setIsLoading(true);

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
      let message = "Não foi possível entrar. Tente novamente.";

      if (error instanceof ApiError) {
        if (error.status === 401) {
          message = "E-mail ou senha incorretos.";
        } else {
          message = error.message;
        }
      } else if (error instanceof Error) {
        message = error.message;
      }

      Alert.alert("Erro ao entrar", message);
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
        <Title>Bem-vindo de volta!</Title>
        <Subtitle>Entre na sua conta para continuar.</Subtitle>

        <Form>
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
            <Label>Senha</Label>

            <PasswordInputContainer>
              <PasswordInput
                placeholder="Digite sua senha"
                value={password}
                onChangeText={setPassword}
                placeholderTextColor={`${theme.colors.black}99`}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="current-password"
                returnKeyType="done"
                editable={!isLoading}
                onSubmitEditing={handleLogin}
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
            title={isLoading ? "Entrando..." : "Entrar"}
            variant="filled"
            onPress={handleLogin}
            disabled={isLoading}
          />
        </ButtonContainer>
      </Content>
    </Container>
  );
};