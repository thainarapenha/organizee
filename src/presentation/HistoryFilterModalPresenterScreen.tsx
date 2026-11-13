import { Modal, Pressable } from "react-native";

import { HistoryDateRangePicker } from "@/components/HistoryDateRangePicker/HistoryDateRangePicker";
import { Dropdown, type DropdownOption } from "@/components/Dropdown/Dropdown";
import { Button } from "@/components/Button/Button";

import {
  ModalOverlay,
  ModalContainer,
  Header,
  Title,
  Form,
  ButtonsContainer,
} from "./HistoryFilterModalPresenterScreen.styles";

interface HistoryFilterModalProps {
  visible: boolean;
  period: {
    startDate: string;
    endDate: string;
  };
  responsible: string;
  responsibleOptions: DropdownOption[];
  onPeriodChange: (period: {
    startDate: string;
    endDate: string;
  }) => void;
  onResponsibleChange: (value: string) => void;
  onApply: () => void;
  onClear: () => void;
  onClose: () => void;
}

export const HistoryFilterModalPresenterScreen = ({
  visible,
  period,
  responsible,
  responsibleOptions,
  onPeriodChange,
  onResponsibleChange,
  onApply,
  onClear,
  onClose,
}: HistoryFilterModalProps) => {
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
            <Title>Filtrar tarefas</Title>
          </Header>

          <Form>
            <HistoryDateRangePicker
              label="Data de conclusão"
              placeholder="Selecione um dia ou período"
              value={period}
              onChange={onPeriodChange}
            />

            <Dropdown
              label="Responsável"
              placeholder="Escolha um membro do apê"
              options={responsibleOptions}
              value={responsible}
              onChange={onResponsibleChange}
            />
          </Form>

          <ButtonsContainer>
            <Button
              title="Aplicar filtro"
              variant="filled"
              onPress={onApply}
            />

            <Button
              title="Limpar"
              variant="outline"
              onPress={onClear}
            />
          </ButtonsContainer>
        </ModalContainer>
      </ModalOverlay>
    </Modal>
  );
}
