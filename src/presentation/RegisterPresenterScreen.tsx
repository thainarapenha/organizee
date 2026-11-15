import { useRef, useState } from "react"
import { Alert } from "react-native"

import { Button } from "@/components/Button/Button"
import { PasswordField } from "@/components/PasswordField/PasswordField"
import { registerUseCase, loginUseCase } from "@/infrastructure/factories/authFactory"
import { usePostAuthNavigation } from "@/hooks/usePostAuthNavigation"
import { getUtf8ByteLength } from "@/utils/password"
import {
  getRegisterErrorMessage,
  normalizeEmail,
  normalizeName,
} from "@/utils/auth"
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
} from "./RegisterPresenterScreen.styles"

export const RegisterPresenterScreen = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const isSubmittingRef = useRef(false)
  const { navigateAfterAuthentication } = usePostAuthNavigation()

  const handleRegister = async () => {
    if (isSubmittingRef.current) {
      return
    }

    const normalizedName = normalizeName(name)
    const normalizedEmail = normalizeEmail(email)

    if (!normalizedName || !normalizedEmail || !password) {
      Alert.alert("Atenção", "Preencha todos os campos.")
      return
    }

    if (password.length < 8) {
      Alert.alert(
        "Atenção",
        "A senha deve ter pelo menos 8 caracteres.",
      )
      return
    }

    if (getUtf8ByteLength(password) > 72) {
      Alert.alert(
        "Atenção",
        "A senha deve ter no máximo 72 bytes em UTF-8.",
      )
      return
    }

    try {
      isSubmittingRef.current = true
      setIsLoading(true)

      await registerUseCase.execute({
        name: normalizedName,
        email: normalizedEmail,
        password,
      })

      await loginUseCase.execute({
        email: normalizedEmail,
        password,
      })

      await navigateAfterAuthentication()
    } catch (error) {
      Alert.alert("Erro ao cadastrar", getRegisterErrorMessage(error))
    } finally {
      isSubmittingRef.current = false
      setIsLoading(false)
    }
  }

  return (
    <Container>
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

            <PasswordField
              placeholder="Digite sua senha"
              value={password}
              onChangeText={setPassword}
              editable={!isLoading}
              returnKeyType="done"
              autoComplete="new-password"
              onSubmitEditing={handleRegister}
            />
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
  )
}
