import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Modal } from "react-native";
import * as Clipboard from "expo-clipboard";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { BottomMenu } from "@/components/BottomMenu/BottomMenu";
import type { Apartment, ApartmentMember } from "@/domain/entities/Apartment";
import type { User } from "@/domain/entities/User";
import {
  getApartmentMembersUseCase,
  getCurrentUserUseCase,
  generateInviteCodeUseCase,
  getMyApartmentUseCase,
  logoutUseCase,
} from "@/infrastructure/factories/authFactory";
import theme from "@/theme/lightTheme";

import {
  Container,
  ScrollContainer,
  Header,
  Title,
  Subtitle,
  Section,
  SectionTitle,
  ApartmentName,
  InviteCode,
  InviteButton,
  InviteButtonText,
  InviteModalOverlay,
  InviteModalContent,
  InviteModalHeader,
  InviteModalTitle,
  InviteModalCloseButton,
  InviteModalDescription,
  UserCard,
  Avatar,
  AvatarText,
  UserInfo,
  UserName,
  UserEmail,
  RoleBadge,
  RoleText,
  OptionButton,
  OptionIcon,
  OptionContent,
  OptionTitle,
  OptionDescription,
  OptionRight,
  MembersContainer,
  MemberItem,
  MemberAvatar,
  MemberAvatarText,
  MemberInfo,
  MemberName,
  MemberEmail,
  MemberRole,
  LogoutButton,
  LogoutText,
  StateContainer,
  StateText,
} from "./ProfilePresenterScreen.styles";

export const ProfilePresenterScreen = () => {
  const navigation = useNavigation<any>();

  const [showMembers, setShowMembers] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [apartment, setApartment] = useState<Apartment | null>(null);
  const [members, setMembers] = useState<ApartmentMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [isInviteModalVisible, setIsInviteModalVisible] = useState(false);
  const [isGeneratingInvite, setIsGeneratingInvite] = useState(false);
  const [inviteCode, setInviteCode] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadProfile = async () => {
      try {
        const [currentUser, currentApartment] = await Promise.all([
          getCurrentUserUseCase.execute(),
          getMyApartmentUseCase.execute(),
        ]);
        const currentMembers = currentApartment
          ? await getApartmentMembersUseCase.execute()
          : [];

        if (!isMounted) {
          return;
        }

        setUser(currentUser);
        setApartment(currentApartment);
        setMembers(currentMembers);
        setHasLoadError(false);
      } catch {
        if (isMounted) {
          setHasLoadError(true);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  const isAdmin = apartment?.role === "admin";

  const handleGenerateInviteCode = async () => {
    if (!isAdmin || isGeneratingInvite) {
      return;
    }

    setIsGeneratingInvite(true);

    try {
      const generatedCode = (await generateInviteCodeUseCase.execute()).trim();

      if (!generatedCode) {
        throw new Error("Código de convite vazio.");
      }

      setInviteCode(generatedCode);
      setIsInviteModalVisible(true);
    } catch {
      Alert.alert(
        "Erro",
        "Não foi possível gerar o código de convite. Tente novamente.",
      );
    } finally {
      setIsGeneratingInvite(false);
    }
  };

  const handleCopyInviteCode = async () => {
    if (!inviteCode) {
      return;
    }

    try {
      await Clipboard.setStringAsync(inviteCode);
      Alert.alert("Código copiado", "O código foi copiado para a área de transferência.");
    } catch {
      Alert.alert("Erro", "Não foi possível copiar o código.");
    }
  };

  const handleLogout = () => {
    Alert.alert(
      "Sair da conta",
      "Tem certeza de que deseja sair do Organizamuus?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Sair",
          style: "destructive",
          onPress: async () => {
            try {
              await logoutUseCase.execute();

              navigation.reset({
                index: 0,
                routes: [{ name: "Start" }],
              });
            } catch {
              Alert.alert(
                "Erro",
                "Não foi possível encerrar sua sessão.",
              );
            }
          },
        },
      ],
    );
  };

  return (
    <Container>
      <ScrollContainer>
        <Header>
          <Title>Meu perfil</Title>
          <Subtitle>
            Gerencie sua conta e seu apartamento.
          </Subtitle>
        </Header>

        {isLoading ? (
          <StateContainer>
            <ActivityIndicator color={theme.colors.primary} />
            <StateText>Carregando dados do perfil...</StateText>
          </StateContainer>
        ) : hasLoadError || !user ? (
          <StateContainer>
            <StateText>
              Não foi possível carregar os dados do perfil.
            </StateText>
          </StateContainer>
        ) : (
          <>
            <Section>
              <SectionTitle>MINHA CONTA</SectionTitle>

              <UserCard>
                <Avatar>
                  <AvatarText>
                    {user.name
                      .split(" ")
                      .map((name) => name[0])
                      .slice(0, 2)
                      .join("")
                      .toUpperCase()}
                  </AvatarText>
                </Avatar>

                <UserInfo>
                  <UserName>{user.name}</UserName>
                  <UserEmail>{user.email}</UserEmail>

                  {apartment && (
                    <RoleBadge isAdmin={isAdmin}>
                      <RoleText isAdmin={isAdmin}>
                        {isAdmin ? "Administrador" : "Membro"}
                      </RoleText>
                    </RoleBadge>
                  )}
                </UserInfo>
              </UserCard>
            </Section>

            <Section>
              <SectionTitle>MEU APARTAMENTO</SectionTitle>

              {apartment ? (
                <>
                  <ApartmentName>{apartment.name}</ApartmentName>

                  <OptionButton
                    onPress={() => setShowMembers((current) => !current)}
                  >
                    <OptionIcon>
                      <Ionicons
                        name="people-outline"
                        size={22}
                        color={theme.colors.secondary}
                      />
                    </OptionIcon>

                    <OptionContent>
                      <OptionTitle>Membros do apartamento</OptionTitle>
                      <OptionDescription>
                        Visualize quem faz parte da sua república.
                      </OptionDescription>
                    </OptionContent>

                    <OptionRight>
                      <Ionicons
                        name={showMembers ? "chevron-up" : "chevron-down"}
                        size={20}
                        color={theme.colors.muted}
                      />
                    </OptionRight>
                  </OptionButton>

                  {isAdmin && (
                    <OptionButton
                      onPress={handleGenerateInviteCode}
                      disabled={isGeneratingInvite}
                    >
                      <OptionIcon>
                        <Ionicons
                          name="person-add-outline"
                          size={22}
                          color={theme.colors.secondary}
                        />
                      </OptionIcon>

                      <OptionContent>
                        <OptionTitle>Convidar pessoas</OptionTitle>
                        <OptionDescription>
                          Gere um código para novos integrantes.
                        </OptionDescription>
                      </OptionContent>

                      <OptionRight>
                        {isGeneratingInvite ? (
                          <ActivityIndicator color={theme.colors.primary} />
                        ) : (
                          <Ionicons
                            name="chevron-forward"
                            size={20}
                            color={theme.colors.muted}
                          />
                        )}
                      </OptionRight>
                    </OptionButton>
                  )}

                  {showMembers && (
                    <MembersContainer>
                      {members.length === 0 ? (
                        <StateText>Nenhum membro encontrado.</StateText>
                      ) : (
                        members.map((member) => {
                          const memberIsAdmin = member.role === "admin";

                          return (
                            <MemberItem key={member.id}>
                              <MemberAvatar>
                                <MemberAvatarText>
                                  {member.name
                                    .split(" ")
                                    .map((name) => name[0])
                                    .slice(0, 2)
                                    .join("")
                                    .toUpperCase()}
                                </MemberAvatarText>
                              </MemberAvatar>

                              <MemberInfo>
                                <MemberName>{member.name}</MemberName>
                                <MemberEmail>{member.email}</MemberEmail>
                              </MemberInfo>

                              <MemberRole isAdmin={memberIsAdmin}>
                                {memberIsAdmin ? "Admin" : "Membro"}
                              </MemberRole>
                            </MemberItem>
                          );
                        })
                      )}
                    </MembersContainer>
                  )}
                </>
              ) : (
                <StateText>Você ainda não participa de um apartamento.</StateText>
              )}
            </Section>
          </>
        )}

        <Section>
          <SectionTitle>CONFIGURAÇÕES</SectionTitle>

          <LogoutButton onPress={handleLogout}>
            <Ionicons
              name="log-out-outline"
              size={22}
              color={theme.colors.danger}
            />
            <LogoutText>Sair da conta</LogoutText>
          </LogoutButton>
        </Section>
      </ScrollContainer>

      <Modal
        visible={isInviteModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsInviteModalVisible(false)}
      >
        <InviteModalOverlay
          onPress={() => setIsInviteModalVisible(false)}
        >
          <InviteModalContent onPress={(event) => event.stopPropagation()}>
            <InviteModalHeader>
              <InviteModalTitle>Código de convite</InviteModalTitle>

              <InviteModalCloseButton
                onPress={() => setIsInviteModalVisible(false)}
                accessibilityLabel="Fechar modal de convite"
              >
                <Ionicons
                  name="close"
                  size={24}
                  color={theme.colors.muted}
                />
              </InviteModalCloseButton>
            </InviteModalHeader>

            <InviteModalDescription>
              Compartilhe este código com quem deseja convidar para o apartamento.
            </InviteModalDescription>

            {inviteCode && <InviteCode>{inviteCode}</InviteCode>}

            <InviteButton onPress={handleCopyInviteCode}>
              <Ionicons
                name="copy-outline"
                size={18}
                color={theme.colors.black}
              />
              <InviteButtonText>Copiar código</InviteButtonText>
            </InviteButton>
          </InviteModalContent>
        </InviteModalOverlay>
      </Modal>

      <BottomMenu
        activeItem="perfil"
        onNavigate={(screen) => {
          switch (screen) {
            case "inicio":
              navigation.navigate("Dashboard");
              break;
            case "historico":
              navigation.navigate("History");
              break;
            case "notificacoes":
              navigation.navigate("Notifications");
              break;
            case "perfil":
              navigation.navigate("Profile");
              break;
          }
        }}
        onAddPress={() => navigation.navigate("CreateTask")}
      />
    </Container>
  );
};
