import { useEffect, useState } from "react"
import { Modal } from "react-native"

import { RadioButton } from "@/components/RadioButton/RadioButton"
import { RadioGroup } from "@/components/RadioButton/RadioButton.styles"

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
} from "@/components/DateRangeDropdown/DateRangeDropdown.styles"

const options = [
  {
    label: "Não repetir",
    value: "none",
    subtitle: "A tarefa será criada uma única vez",
  },
  {
    label: "A cada 1 semana",
    value: "1",
    subtitle: "Repete semanalmente",
  },
  {
    label: "A cada 2 semanas",
    value: "2",
    subtitle: "Repete a cada duas semanas",
  },
  {
    label: "A cada 3 semanas",
    value: "3",
    subtitle: "Repete a cada três semanas",
  },
  {
    label: "A cada 4 semanas",
    value: "4",
    subtitle: "Repete a cada quatro semanas",
  },
]

type RecurrencePickerProps = {
  label: string
  placeholder?: string
  value: string
  onChange: (value: string) => void
}

export const RecurrencePicker = ({
  label,
  placeholder = "Selecione a frequência",
  value,
  onChange,
}: RecurrencePickerProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedValue, setSelectedValue] = useState(value)

  useEffect(() => {
    if (!isOpen) {
      setSelectedValue(value)
    }
  }, [isOpen, value])

  const selectedOption = options.find(
    (option) => option.value === value,
  )

  const handleConfirm = () => {
    if (!selectedValue) {
      return
    }

    onChange(selectedValue)
    setIsOpen(false)
  }

  return (
    <Container>
      <Label>{label}</Label>

      <DropdownButton
        onPress={() => {
          setSelectedValue(value)
          setIsOpen(true)
        }}
      >
        <DropdownText selected={!!selectedOption}>
          {selectedOption?.label ?? placeholder}
        </DropdownText>

        <DropdownText selected={!!selectedOption}>▼</DropdownText>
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
              <ModalTitle>Com que frequência?</ModalTitle>

              <CloseButton onPress={() => setIsOpen(false)}>
                <CloseText>×</CloseText>
              </CloseButton>
            </ModalHeader>

            <RadioGroup>
              {options.map((option) => (
                <RadioButton
                  key={option.value}
                  title={option.label}
                  subtitle={option.subtitle}
                  selected={selectedValue === option.value}
                  onPress={() => setSelectedValue(option.value)}
                />
              ))}
            </RadioGroup>

            <ConfirmButton
              onPress={handleConfirm}
              disabled={!selectedValue}
            >
              <ConfirmText>Confirmar</ConfirmText>
            </ConfirmButton>
          </ModalContainer>
        </ModalOverlay>
      </Modal>
    </Container>
  )
}
