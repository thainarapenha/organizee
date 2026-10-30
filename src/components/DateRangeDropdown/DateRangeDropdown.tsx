import { useEffect, useState } from "react"
import { Modal } from "react-native"
import { Calendar } from "react-native-calendars"
import { formatDate } from "@/utils/formatDate"
import "@/utils/calendarLocale"
import theme from "@/theme/lightTheme"

import {
  Container,
  Label,
  DropdownButton,
  DropdownText,
  ModalOverlay,
  ModalContainer,
  ModalHeader,
  ModalTitle,
  CloseButton,
  CloseText,
  ConfirmButton,
  ConfirmText,
} from "./DateRangeDropdown.styles";

type DateRangePickerProps = {
  label: string;
  placeholder?: string;
  value?: {
    startDate: string;
    endDate: string;
  };
  onChange?: (range: {
    startDate: string;
    endDate: string;
  }) => void;
};

export const DateRangePicker = ({
  label,
  placeholder = "Selecione um dia",
  value,
  onChange,
}: DateRangePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(
    value?.startDate ?? "",
  );

  useEffect(() => {
    if (!isOpen) {
      setSelectedDate(value?.startDate ?? "");
    }
  }, [isOpen, value?.startDate]);

  function handleDayPress(day: { dateString: string }) {
    setSelectedDate(day.dateString);
  }

  function handleConfirm() {
    if (!selectedDate) {
      return;
    }

    onChange?.({
      startDate: selectedDate,
      endDate: selectedDate,
    });

    setIsOpen(false);
  }

  const markedDates: Record<string, object> = selectedDate
    ? {
      [selectedDate]: {
        selected: true,
        selectedColor: theme.colors.primary,
        selectedTextColor: theme.colors.black,
      },
    }
    : {};

  return (
    <Container>
      <Label>{label}</Label>

      <DropdownButton onPress={() => setIsOpen(true)}>
        <DropdownText selected={!!selectedDate}>
          {selectedDate
            ? formatDate(selectedDate)
            : placeholder}
        </DropdownText>

        <DropdownText selected={!!selectedDate}>
          ▼
        </DropdownText>
      </DropdownButton>

      <Modal
        visible={isOpen}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setIsOpen(false)}
      >
        <ModalOverlay onTouchEnd={() => setIsOpen(false)}>
          <ModalContainer onTouchEnd={(event) => event.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>Selecionar data</ModalTitle>

              <CloseButton onPress={() => setIsOpen(false)}>
                <CloseText>×</CloseText>
              </CloseButton>
            </ModalHeader>

            <Calendar
              markedDates={markedDates}
              onDayPress={handleDayPress}
              firstDay={0}
              enableSwipeMonths
            />

            <ConfirmButton
              onPress={handleConfirm}
              disabled={!selectedDate}
            >
              <ConfirmText>Confirmar</ConfirmText>
            </ConfirmButton>
          </ModalContainer>
        </ModalOverlay>
      </Modal>
    </Container>
  );
}