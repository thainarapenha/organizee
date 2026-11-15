import type { Apartment } from "@/domain/entities/Apartment";
import type { User } from "@/domain/entities/User";

import {
  Avatar,
  AvatarText,
  RoleBadge,
  RoleText,
  Section,
  SectionTitle,
  UserCard,
  UserEmail,
  UserInfo,
  UserName,
} from "./ProfileAccountSection.styles";

interface ProfileAccountSectionProps {
  user: User;
  apartment: Apartment | null;
}

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export const ProfileAccountSection = ({
  user,
  apartment,
}: ProfileAccountSectionProps) => {
  const isAdmin = apartment?.role === "admin";

  return (
    <Section>
      <SectionTitle>MINHA CONTA</SectionTitle>
      <UserCard>
        <Avatar>
          <AvatarText>{getInitials(user.name)}</AvatarText>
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
  );
};
