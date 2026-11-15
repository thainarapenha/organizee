import { useState } from "react"
import { ActivityIndicator, Alert } from "react-native"
import { useNavigation } from "@react-navigation/native"
import type { NativeStackNavigationProp } from "@react-navigation/native-stack"

import { InviteCodeModal } from "@/components/InviteCodeModal/InviteCodeModal"
import { PasswordChangeModal } from "@/components/PasswordChangeModal/PasswordChangeModal"
import { ProfileAccountSection } from "@/components/ProfileAccountSection/ProfileAccountSection"
import { ProfileApartmentSection } from "@/components/ProfileApartmentSection/ProfileApartmentSection"
import { ProfileExitSection } from "@/components/ProfileExitSection/ProfileExitSection"
import { ProfileSecuritySection } from "@/components/ProfileSecuritySection/ProfileSecuritySection"
import { logoutUseCase } from "@/infrastructure/factories/authFactory"
import { useProfileApartmentActions } from "@/hooks/useProfileApartmentActions"
import { useProfileData } from "@/hooks/useProfileData"
import { useProfilePassword } from "@/hooks/useProfilePassword"
import theme from "@/theme/lightTheme"

import {
  Container,
  Header,
  ScrollContainer,
  StateContainer,
  StateText,
  Subtitle,
  Title,
} from "./ProfilePresenterScreen.styles"

type ProfileNavigation = NativeStackNavigationProp<
  ReactNavigation.RootParamList & Record<string, undefined>
>

export const ProfilePresenterScreen = () => {
  const navigation = useNavigation<ProfileNavigation>()
  const [showMembers, setShowMembers] = useState(false)
  const {
    user,
    apartment,
    members,
    isLoading,
    hasLoadError,
    setApartment,
    setMembers,
  } = useProfileData()
  const password = useProfilePassword()
  const apartmentActions = useProfileApartmentActions({
    apartment,
    navigation,
    setApartment,
    setMembers,
  })

  const handleLogout = () => {
    Alert.alert(
      "Sair da conta",
      "Tem certeza de que deseja sair do Organizamuus?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Sair",
          style: "destructive",
          onPress: async () => {
            try {
              await logoutUseCase.execute()
              navigation.reset({
                index: 0,
                routes: [{ name: "Start" }],
              })
            } catch {
              Alert.alert("Erro", "Não foi possível encerrar sua sessão.")
            }
          },
        },
      ],
    )
  }

  const renderProfileContent = () => {
    if (isLoading) {
      return (
        <StateContainer>
          <ActivityIndicator color={theme.colors.primary} />
          <StateText>Carregando dados do perfil...</StateText>
        </StateContainer>
      )
    }

    if (hasLoadError || !user) {
      return (
        <StateContainer>
          <StateText>Não foi possível carregar os dados do perfil.</StateText>
        </StateContainer>
      )
    }

    return (
      <>
        <ProfileAccountSection user={user} apartment={apartment} />
        <ProfileApartmentSection
          apartment={apartment}
          members={members}
          showMembers={showMembers}
          isGeneratingInvite={apartmentActions.isGeneratingInvite}
          memberAction={apartmentActions.memberAction}
          isActionInProgress={apartmentActions.isActionInProgress}
          onToggleMembers={() => setShowMembers((current) => !current)}
          onGenerateInvite={apartmentActions.generateInviteCode}
          onRemoveMember={apartmentActions.removeMember}
          onTransferAdmin={apartmentActions.transferAdmin}
        />
      </>
    )
  }

  return (
    <Container>
      <ScrollContainer>
        <Header>
          <Title>Meu perfil</Title>
          <Subtitle>Gerencie sua conta e seu apartamento.</Subtitle>
        </Header>

        {renderProfileContent()}

        <ProfileSecuritySection
          disabled={password.isChangingPassword}
          onChangePassword={password.openPasswordModal}
        />
        <ProfileExitSection
          hasApartment={Boolean(apartment)}
          isActionInProgress={apartmentActions.isActionInProgress}
          isLeavingApartment={apartmentActions.isLeavingApartment}
          onLeaveApartment={apartmentActions.leaveApartment}
          onLogout={handleLogout}
        />
      </ScrollContainer>

      <InviteCodeModal
        visible={apartmentActions.isInviteModalVisible}
        inviteCode={apartmentActions.inviteCode}
        onClose={() => apartmentActions.setIsInviteModalVisible(false)}
        onCopy={apartmentActions.copyInviteCode}
      />
      <PasswordChangeModal
        visible={password.isPasswordModalVisible}
        currentPassword={password.currentPassword}
        newPassword={password.newPassword}
        passwordConfirmation={password.passwordConfirmation}
        errors={password.passwordErrors}
        isChanging={password.isChangingPassword}
        showCurrentPassword={password.showCurrentPassword}
        showNewPassword={password.showNewPassword}
        showPasswordConfirmation={password.showPasswordConfirmation}
        onCurrentPasswordChange={password.setCurrentPassword}
        onNewPasswordChange={password.setNewPassword}
        onPasswordConfirmationChange={password.setPasswordConfirmation}
        onToggleCurrentPassword={() =>
          password.setShowCurrentPassword((current) => !current)
        }
        onToggleNewPassword={() =>
          password.setShowNewPassword((current) => !current)
        }
        onTogglePasswordConfirmation={() =>
          password.setShowPasswordConfirmation((current) => !current)
        }
        onClose={password.closePasswordModal}
        onSubmit={password.changePassword}
      />
    </Container>
  )
}
