import { Ionicons } from "@expo/vector-icons";
import theme from "@/theme/lightTheme";

import {
  Container,
  MenuItem,
  MenuLabel,
} from "./BottomMenu.styles";

interface BottomMenuProps {
  activeItem?: "historico" | "criarTarefa" | "perfil";
  onNavigate?: (
    screen: "historico" | "criarTarefa" | "perfil"
  ) => void;
  onAddPress?: () => void;
}

export const BottomMenu = ({ activeItem, onNavigate }: BottomMenuProps) => {
  return (
    <Container>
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

      <MenuItem onPress={() => onNavigate?.("criarTarefa")}>
        <Ionicons
          name="create-outline"
          size={23}
          color={
            activeItem === "criarTarefa"
              ? theme.colors.primary
              : theme.colors.black
          }
        />

        <MenuLabel active={activeItem === "criarTarefa"}>
          Criar Tarefas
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
