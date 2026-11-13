import { useState } from "react";
import { Modal, Pressable, ScrollView } from "react-native";

import {
  Container,
  Label,
  DropdownButton,
  DropdownText,
  ModalOverlay,
  OptionsContainer,
  Option,
  OptionText,
} from "./Dropdown.styles";

export type DropdownOption = {
  label: string;
  value: string;
};

type DropdownProps = {
  label: string;
  placeholder?: string;
  options: DropdownOption[];
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
};

export const Dropdown = ({
  label,
  placeholder = "Selecione",
  options,
  value,
  onChange,
  disabled = false
}: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(
    (option) => option.value === value,
  );

  function handleSelect(option: DropdownOption) {
    onChange?.(option.value);
    setIsOpen(false);
  }

  return (
    <Container>
      <Label>{label}</Label>

      <DropdownButton
        disabled={disabled}
        onPress={() => setIsOpen(true)}
      >
        <DropdownText selected={!!value} disabled={disabled}>
          {selectedOption?.label ?? placeholder}
        </DropdownText>

        <DropdownText selected={!!value} disabled={disabled}>
          {isOpen ? "▲" : "▼"}
        </DropdownText>
      </DropdownButton>

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setIsOpen(false)}
      >
        <ModalOverlay>
          <Pressable
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
            }}
            onPress={() => setIsOpen(false)}
          />

          <OptionsContainer>
            <ScrollView
              nestedScrollEnabled
              showsVerticalScrollIndicator
              keyboardShouldPersistTaps="handled"
            >
              {options.map((option) => (
                <Option
                  key={option.value}
                  onPress={() => handleSelect(option)}
                >
                  <OptionText>
                    {option.label}
                  </OptionText>
                </Option>
              ))}
            </ScrollView>
          </OptionsContainer>
        </ModalOverlay>
      </Modal>
    </Container>
  );
};