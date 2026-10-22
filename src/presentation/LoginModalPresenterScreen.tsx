import { useState } from "react";
import { Modal, Pressable } from "react-native";

import {
  ModalOverlay,
  ModalContainer,
  Header,
  Title,
  Form,
  Label,
  Input,
  ButtonsContainer,
} from "./LoginModalPresenterScreen.styles";

import { Button } from "@/components/Button/Button";
import { useNavigation } from "@react-navigation/native";
import theme from "@/theme/lightTheme";

type LoginModalProps = {
  visible: boolean;
  onClose: () => void;
};

export const LoginModalPresenterScreen = ({visible, onClose}: LoginModalProps) => {
  const navigation = useNavigation();
  
  const [whatsapp, setWhatsapp] = useState("");

  const handleNext = () => {
    onClose
    navigation.navigate("Dashboard");
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <ModalOverlay>
        <Pressable
          style={{ flex: 1 }}
          onPress={onClose}
        />
        
        <ModalContainer>
          <Header>
            <Title>Bem-vindo de volta!</Title>
          </Header>

          <Form>
            <Label>Confirme seu número de WhatsApp para continuar</Label>

            <Input
              placeholder="(00)0 0000-0000"
              value={whatsapp}
              onChangeText={setWhatsapp}
              keyboardType="phone-pad"
              placeholderTextColor={`${theme.colors.black}99`}
            />
          </Form>

          <ButtonsContainer>
            <Button
              title="Próximo"
              variant="filled"
              onPress={handleNext}
            />

            <Button
              title="Voltar"
              variant="outline"
              onPress={onClose}
            />
          </ButtonsContainer>
        </ModalContainer>
      </ModalOverlay>
    </Modal>
  );
}
