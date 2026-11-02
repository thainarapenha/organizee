import { useState } from "react";
import { Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { BottomMenu } from "@/components/BottomMenu/BottomMenu";
import { logoutUseCase } from "@/infrastructure/factories/authFactory";
import theme from "@/theme/lightTheme";

import {
  Container,
  ScrollContainer,
  Header,
  Title,
  Subtitle,
  Section,
  SectionTitle,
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
  InviteContainer,
  InviteCode,
  InviteButton,
  InviteButtonText,
  LogoutButton,
  LogoutText,
} from "./ProfilePresenterScreen.styles";

const userMock = {
  name: "Thainara Penha",
  email: "thainara@email.com",
  role: "admin" as "admin" | "member",
};

const apartmentMock = {
  name: "República Organizamuus",
  membersCount: 4,
};

const membersMock = [
  {
    id: "1",
    name: "Thainara Penha",
    email: "thainara@email.com",
    role: "admin",
  },
  {
    id: "2",
    name: "Ana Oliveira",
    email: "ana@email.com",
    role: "member",
  },
  {
    id: "3",
    name: "Lucas Santos",
    email: "lucas@email.com",
    role: "member",
  },
  {
    id: "4",
    name: "Mariana Costa",
    email: "mariana@email.com",
    role: "member",
  },
];

const inviteCodeMock = "ORG8X2AB";

export const ProfilePresenterScreen = () => {
  const navigation = useNavigation<any>();

  const [showMembers, setShowMembers] = useState(false);
  const [showInvite, setShowInvite] = useState(false);

  const isAdmin = userMock.role === "admin";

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

  const handleShowInvite = () => {
    setShowInvite((current) => !current);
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

        <Section>
          <SectionTitle>MINHA CONTA</SectionTitle>

          <UserCard>
            <Avatar>
              <AvatarText>
                {userMock.name
                  .split(" ")
                  .map((name) => name[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </AvatarText>
            </Avatar>

            <UserInfo>
              <UserName>{userMock.name}</UserName>
              <UserEmail>{userMock.email}</UserEmail>

              <RoleBadge isAdmin={isAdmin}>
                <RoleText isAdmin={isAdmin}>
                  {isAdmin ? "Administrador" : "Membro"}
                </RoleText>
              </RoleBadge>
            </UserInfo>
          </UserCard>
        </Section>

        <Section>
          <SectionTitle>MEU APARTAMENTO</SectionTitle>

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
                name={
                  showMembers
                    ? "chevron-up"
                    : "chevron-down"
                }
                size={20}
                color={theme.colors.muted}
              />
            </OptionRight>
          </OptionButton>

          {showMembers && (
            <MembersContainer>
              {membersMock.map((member) => {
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
              })}
            </MembersContainer>
          )}

          {isAdmin && (
            <>
              <OptionButton onPress={handleShowInvite}>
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
                  <Ionicons
                    name={
                      showInvite
                        ? "chevron-up"
                        : "chevron-down"
                    }
                    size={20}
                    color={theme.colors.muted}
                  />
                </OptionRight>
              </OptionButton>

              {showInvite && (
                <InviteContainer>
                  <OptionDescription>
                    Compartilhe este código com quem deseja
                    convidar para o apartamento.
                  </OptionDescription>

                  <InviteCode>{inviteCodeMock}</InviteCode>

                  <InviteButton
                    onPress={() =>
                      Alert.alert(
                        "Convite",
                        "A integração para compartilhar o código será implementada posteriormente.",
                      )
                    }
                  >
                    <Ionicons
                      name="share-social-outline"
                      size={18}
                      color={theme.colors.black}
                    />
                    <InviteButtonText>
                      Compartilhar convite
                    </InviteButtonText>
                  </InviteButton>
                </InviteContainer>
              )}
            </>
          )}
        </Section>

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