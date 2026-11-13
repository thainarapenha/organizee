import { useEffect, useState } from "react";
import { Modal } from "react-native";
import { Calendar } from "react-native-calendars";

import { Button } from "@/components/Button/Button";
import { formatDate } from "@/utils/formatDate";
import "@/utils/calendarLocale";
import theme from "@/theme/lightTheme";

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
} from "@/components/DateRangeDropdown/DateRangeDropdown.styles";
import {
  ClearSelectionButton,
  ClearSelectionText,
  ConfirmButtonContainer,
} from "./HistoryDateRangePicker.styles";

interface DateRangeValue {
  startDate: string;
  endDate: string;
}

interface HistoryDateRangePickerProps {
  label: string;
  placeholder?: string;
  value: DateRangeValue;
  onChange: (range: DateRangeValue) => void;
}

const emptyRange: DateRangeValue = {
  startDate: "",
  endDate: "",
};

const formatSelectedRange = (range: DateRangeValue): string => {
  if (!range.startDate) {
    return "";
  }

  if (!range.endDate || range.startDate === range.endDate) {
    return formatDate(range.startDate);
  }

  return `${formatDate(range.startDate)} - ${formatDate(range.endDate)}`;
};

const getDateParts = (value: string): [number, number, number] => {
  const [year, month, day] = value.split("-").map(Number);

  return [year, month, day];
};

const formatDateKey = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getDateKeysInRange = (startDate: string, endDate: string): string[] => {
  const [startYear, startMonth, startDay] = getDateParts(startDate);
  const [endYear, endMonth, endDay] = getDateParts(endDate);
  const current = new Date(startYear, startMonth - 1, startDay);
  const end = new Date(endYear, endMonth - 1, endDay);
  const dates: string[] = [];

  while (current <= end) {
    dates.push(formatDateKey(current));
    current.setDate(current.getDate() + 1);
  }

  return dates;
};

export const HistoryDateRangePicker = ({
  label,
  placeholder = "Selecione um dia ou período",
  value,
  onChange,
}: HistoryDateRangePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [draftRange, setDraftRange] = useState<DateRangeValue>(value);

  useEffect(() => {
    if (!isOpen) {
      setDraftRange(value);
    }
  }, [isOpen, value]);

  const handleDayPress = ({ dateString }: { dateString: string }) => {
    if (!draftRange.startDate || draftRange.endDate) {
      setDraftRange({ startDate: dateString, endDate: "" });
      return;
    }

    if (dateString < draftRange.startDate) {
      setDraftRange({
        startDate: dateString,
        endDate: draftRange.startDate,
      });
      return;
    }

    setDraftRange({
      startDate: draftRange.startDate,
      endDate: dateString,
    });
  };

  const handleConfirm = () => {
    if (!draftRange.startDate) {
      return;
    }

    onChange({
      startDate: draftRange.startDate,
      endDate: draftRange.endDate || draftRange.startDate,
    });
    setIsOpen(false);
  };

  const handleClear = () => {
    setDraftRange(emptyRange);
    onChange(emptyRange);
    setIsOpen(false);
  };

  const now = new Date();
  const todayKey = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  const markedDates: Record<string, object> = {
    [todayKey]: {
      marked: true,
      dotColor: theme.colors.secondary,
      textColor: theme.colors.secondary,
    },
  };

  if (draftRange.startDate) {
    if (!draftRange.endDate || draftRange.startDate === draftRange.endDate) {
      markedDates[draftRange.startDate] = {
        selected: true,
        selectedColor: theme.colors.primary,
        selectedTextColor: theme.colors.black,
        marked: draftRange.startDate === todayKey,
        dotColor: theme.colors.secondary,
      };
    } else {
      const rangeDates = getDateKeysInRange(
        draftRange.startDate,
        draftRange.endDate,
      );

      rangeDates.forEach((date, index) => {
        markedDates[date] = {
          startingDay: index === 0,
          endingDay: index === rangeDates.length - 1,
          color: theme.colors.primary,
          textColor: theme.colors.black,
          marked: date === todayKey,
          dotColor: theme.colors.secondary,
        };
      });
    }
  }

  const selectedLabel = formatSelectedRange(value);

  return (
    <Container>
      <Label>{label}</Label>

      <DropdownButton
        onPress={() => {
          setDraftRange(value);
          setIsOpen(true);
        }}
      >
        <DropdownText selected={Boolean(selectedLabel)}>
          {selectedLabel || placeholder}
        </DropdownText>

        <DropdownText selected={Boolean(selectedLabel)}>▼</DropdownText>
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
              <ModalTitle>Selecionar data de conclusão</ModalTitle>

              <CloseButton onPress={() => setIsOpen(false)}>
                <CloseText>×</CloseText>
              </CloseButton>
            </ModalHeader>

            <Calendar
              markedDates={markedDates}
              markingType="period"
              onDayPress={handleDayPress}
              firstDay={0}
              enableSwipeMonths
            />

            <ClearSelectionButton onPress={handleClear}>
              <ClearSelectionText>Limpar seleção</ClearSelectionText>
            </ClearSelectionButton>

            <ConfirmButtonContainer>
              <Button
                title="Confirmar"
                onPress={handleConfirm}
                disabled={!draftRange.startDate}
              />
            </ConfirmButtonContainer>
          </ModalContainer>
        </ModalOverlay>
      </Modal>
    </Container>
  );
};
