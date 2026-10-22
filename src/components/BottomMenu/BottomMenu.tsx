import { Ionicons } from "@expo/vector-icons";
import theme from "@/theme/lightTheme";

import {
  Container,
  MenuItem,
  MenuLabel,
  AddButton,
  AddIcon,
} from "./BottomMenu.styles";

interface BottomMenuProps {
  activeItem?: "inicio" | "historico" | "notificacoes" | "perfil";
  onNavigate?: (
    screen: "inicio" | "historico" | "notificacoes" | "perfil"
  ) => void;
  onAddPress?: () => void;
}

export const BottomMenu = ({
  activeItem = "inicio",
  onNavigate,
  onAddPress,
}: BottomMenuProps) => {
  return (
    <Container>
      <MenuItem onPress={() => onNavigate?.("inicio")}>
        <Ionicons
          name="home-outline"
          size={23}
          color={activeItem === "inicio" ? theme.colors.primary : theme.colors.black}
        />

        <MenuLabel active={activeItem === "inicio"}>
          Início
        </MenuLabel>
      </MenuItem>

      <MenuItem onPress={() => onNavigate?.("historico")}>
        <Ionicons
          name="calendar-outline"
          size={23}
          color={
            activeItem === "historico"
              ? theme.colors.primary
              : theme.colors.black
          }
        />

        <MenuLabel active={activeItem === "historico"}>
          Histórico
        </MenuLabel>
      </MenuItem>

      <AddButton onPress={onAddPress}>
        <AddIcon>+</AddIcon>
      </AddButton>

      <MenuItem onPress={() => onNavigate?.("notificacoes")}>
        <Ionicons
          name="notifications-outline"
          size={23}
          color={
            activeItem === "notificacoes"
              ? theme.colors.primary
              : theme.colors.black
          }
        />

        <MenuLabel active={activeItem === "notificacoes"}>
          Notificações
        </MenuLabel>
      </MenuItem>

      <MenuItem onPress={() => onNavigate?.("perfil")}>
        <Ionicons
          name="person-outline"
          size={23}
          color={
            activeItem === "perfil"
              ? theme.colors.primary
              : theme.colors.black
          }
        />

        <MenuLabel active={activeItem === "perfil"}>
          Perfil
        </MenuLabel>
      </MenuItem>
    </Container>
  );
};
