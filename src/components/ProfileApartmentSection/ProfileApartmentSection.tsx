import { ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import type { Apartment, ApartmentMember } from "@/domain/entities/Apartment";
import theme from "@/theme/lightTheme";

import {
  ApartmentName,
  MemberActionButton,
  MemberActionText,
  MemberActions,
  MemberAvatar,
  MemberAvatarText,
  MemberEmail,
  MemberInfo,
  MemberItem,
  MemberName,
  MemberRole,
  MembersContainer,
  OptionButton,
  OptionContent,
  OptionDescription,
  OptionIcon,
  OptionRight,
  OptionTitle,
  Section,
  SectionTitle,
  StateText,
} from "./ProfileApartmentSection.styles";

interface ProfileApartmentSectionProps {
  apartment: Apartment | null;
  members: ApartmentMember[];
  showMembers: boolean;
  isGeneratingInvite: boolean;
  memberAction: string | null;
  isActionInProgress: boolean;
  onToggleMembers: () => void;
  onGenerateInvite: () => void;
  onRemoveMember: (member: ApartmentMember) => void;
  onTransferAdmin: (member: ApartmentMember) => void;
}

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export const ProfileApartmentSection = ({
  apartment,
  members,
  showMembers,
  isGeneratingInvite,
  memberAction,
  isActionInProgress,
  onToggleMembers,
  onGenerateInvite,
  onRemoveMember,
  onTransferAdmin,
}: ProfileApartmentSectionProps) => {
  const isAdmin = apartment?.role === "admin";

  return (
    <Section>
      <SectionTitle>MEU APARTAMENTO</SectionTitle>
      {apartment ? (
        <>
          <ApartmentName>{apartment.name}</ApartmentName>
          <OptionButton onPress={onToggleMembers}>
            <OptionIcon>
              <Ionicons name="people-outline" size={22} color={theme.colors.success} />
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
          {showMembers && (
            <MembersContainer>
              {members.length === 0 ? (
                <StateText>Nenhum membro encontrado.</StateText>
              ) : (
                members.map((member) => {
                  const memberIsAdmin = member.role === "admin";
                  const isRemoving = memberAction === `remove:${member.id}`;
                  const isTransferring = memberAction === `transfer:${member.id}`;

                  return (
                    <MemberItem key={member.id}>
                      <MemberAvatar>
                        <MemberAvatarText>{getInitials(member.name)}</MemberAvatarText>
                      </MemberAvatar>
                      <MemberInfo>
                        <MemberName>{member.name}</MemberName>
                        <MemberEmail>{member.email}</MemberEmail>
                      </MemberInfo>
                      {isAdmin && !memberIsAdmin ? (
                        <MemberActions>
                          <MemberActionButton
                            disabled={isActionInProgress}
                            onPress={() => onTransferAdmin(member)}
                          >
                            <MemberActionText>
                              {isTransferring ? "Transferindo..." : "Tornar admin"}
                            </MemberActionText>
                          </MemberActionButton>
                          <MemberActionButton
                            disabled={isActionInProgress}
                            onPress={() => onRemoveMember(member)}
                          >
                            <MemberActionText destructive>
                              {isRemoving ? "Removendo..." : "Remover"}
                            </MemberActionText>
                          </MemberActionButton>
                        </MemberActions>
                      ) : (
                        <MemberRole isAdmin={memberIsAdmin}>
                          {memberIsAdmin ? "Admin" : "Membro"}
                        </MemberRole>
                      )}
                    </MemberItem>
                  );
                })
              )}
            </MembersContainer>
          )}
          {isAdmin && (
            <OptionButton disabled={isGeneratingInvite} onPress={onGenerateInvite}>
              <OptionIcon>
                <Ionicons name="person-add-outline" size={22} color={theme.colors.success} />
              </OptionIcon>
              <OptionContent>
                <OptionTitle>Convidar pessoas</OptionTitle>
                <OptionDescription>Gere um código para novos integrantes.</OptionDescription>
              </OptionContent>
              <OptionRight>
                {isGeneratingInvite ? (
                  <ActivityIndicator color={theme.colors.primary} />
                ) : (
                  <Ionicons name="chevron-forward" size={20} color={theme.colors.muted} />
                )}
              </OptionRight>
            </OptionButton>
          )}
        </>
      ) : (
        <StateText>Você ainda não participa de um apartamento.</StateText>
      )}
    </Section>
  );
};
