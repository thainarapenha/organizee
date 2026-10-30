
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { HeaderComponent } from "@/components/Header/Header";
import { Button } from "@/components/Button/Button";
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
  const navigation = useNavigation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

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
              />

              <Pressable
                onPress={() => setShowPassword((current) => !current)}
                hitSlop={10}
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
            title="Entrar"
            variant="filled"
            onPress={() => navigation.navigate("ApartmentSetup")}
          />
        </ButtonContainer>
      </Content>
    </Container>
  );
};