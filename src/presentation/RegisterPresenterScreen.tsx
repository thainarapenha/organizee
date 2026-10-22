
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
  PasswordInput,
  PasswordInputContainer,
} from "./RegisterPresenterScreen.styles";

export const RegisterPresenterScreen = () => {
  const navigation = useNavigation();

  const [name, setName] = useState("");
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
            title="Cadastrar"
            variant="filled"
            onPress={() => navigation.navigate("Dashboard")}
          />
        </ButtonContainer>
      </Content>
    </Container>
  );
};
