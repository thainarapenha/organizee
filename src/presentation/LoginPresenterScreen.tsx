import { useRef, useState } from "react"
import { Alert } from "react-native"

import { Button } from "@/components/Button/Button"
import { PasswordField } from "@/components/PasswordField/PasswordField"
import { loginUseCase } from "@/infrastructure/factories/authFactory"
import { usePostAuthNavigation } from "@/hooks/usePostAuthNavigation"
import { getLoginErrorMessage, normalizeEmail } from "@/utils/auth"
import theme from "@/theme/lightTheme"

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
} from "./LoginPresenterScreen.styles"

export const LoginPresenterScreen = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const isSubmittingRef = useRef(false)
  const { navigateAfterAuthentication } = usePostAuthNavigation()

  const handleLogin = async () => {
    if (isSubmittingRef.current) {
      return
    }

    const normalizedEmail = normalizeEmail(email)

    if (!normalizedEmail || !password.trim()) {
      Alert.alert("Atenção", "Preencha o e-mail e a senha.")
      return
    }

    try {
      isSubmittingRef.current = true
      setIsLoading(true)

      await loginUseCase.execute({
        email: normalizedEmail,
        password,
      })

      await navigateAfterAuthentication()
    } catch (error) {
      Alert.alert("Erro ao entrar", getLoginErrorMessage(error))
    } finally {
      isSubmittingRef.current = false
      setIsLoading(false)
    }
  }

  return (
    <Container>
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

            <PasswordField
              placeholder="Digite sua senha"
              value={password}
              onChangeText={setPassword}
              editable={!isLoading}
              returnKeyType="done"
              autoComplete="current-password"
              onSubmitEditing={handleLogin}
            />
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
  )
}
