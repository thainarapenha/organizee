import React, { useState } from "react"
import { Alert } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"

import { DateRangePicker } from "@/components/DateRangeDropdown/DateRangeDropdown"
import { RecurrencePicker } from "@/components/RecurrencePicker/RecurrencePicker"
import { SelectionCard } from "@/components/SelectionCard/SelectionCard"
import { Button } from "@/components/Button/Button"
import { Toast } from "@/components/Toast/Toast"

import { rooms } from "@/constants/rooms"
import { createTaskUseCase } from "@/infrastructure/factories/taskFactory"
import type { TaskRoom } from "@/domain/entities/Task"
import theme from "@/theme/lightTheme"

import {
  Container,
  ContainerForm,
  SelectionGrid,
  Label,
  ButtonContainer,
  FormScroll,
  TitleInput,
} from "./CreateTaksPresenterScreen.styles"

export const CreateTaskPresenterScreen = () => {
  const navigation = useNavigation()

  const [task, setTask] = useState("")
  const [selectedRoom, setSelectedRoom] = useState<TaskRoom | "">("")
  const [recurrenceIntervalWeeks, setRecurrenceIntervalWeeks] = useState("")

  const [period, setPeriod] = useState({
    startDate: "",
    endDate: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccessToastVisible, setIsSuccessToastVisible] = useState(false)

  const handleRoomChange = (room: TaskRoom) => {
    setSelectedRoom(room)
    setTask("")
  }

  const isFormValid =
    selectedRoom !== "" &&
    task !== "" &&
    period.startDate !== "" &&
    period.endDate !== "" &&
    period.endDate >= period.startDate &&
    recurrenceIntervalWeeks !== ""

  const handleSubmit = async () => {
    if (!isFormValid || isSubmitting || isSuccessToastVisible) return

    const recurrenceValue =
      recurrenceIntervalWeeks === "none"
        ? null
        : (Number(recurrenceIntervalWeeks) as 1 | 2 | 3 | 4)

    const payload = {
      room: selectedRoom,
      description: task,
      scheduledDate: period.startDate,
      recurrenceIntervalWeeks: recurrenceValue,
    }

    try {
      setIsSubmitting(true)

      await createTaskUseCase.execute(payload)
      setIsSuccessToastVisible(true)
    } catch (error) {
      Alert.alert(
        "Erro",
        error instanceof Error
          ? error.message
          : "Não foi possível cadastrar a tarefa.",
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Container>
      <FormScroll showsVerticalScrollIndicator={false}>
        <ContainerForm>
          <Label>Título da tarefa</Label>

          <TitleInput
            value={task}
            onChangeText={setTask}
            placeholder="Digite o título da tarefa"
            placeholderTextColor={theme.colors.gray_500}
          />

          <Label>Onde será feito?</Label>

          <SelectionGrid>
            {rooms.map((room) => (
              <SelectionCard
                key={room.value}
                label={room.label}
                icon={
                  <Ionicons
                    name={room.icon as keyof typeof Ionicons.glyphMap}
                    size={24}
                    color={
                      selectedRoom === room.value
                        ? theme.colors.white
                        : theme.colors.black
                    }
                  />
                }
                selected={selectedRoom === room.value}
                onPress={() => handleRoomChange(room.value)}
              />
            ))}
          </SelectionGrid>

          <DateRangePicker
            label="Quando?"
            placeholder="Selecione o período"
            value={period}
            onChange={setPeriod}
          />

          <RecurrencePicker
            label="Com que frequência?"
            placeholder="Selecione a frequência"
            value={recurrenceIntervalWeeks}
            onChange={setRecurrenceIntervalWeeks}
          />
        </ContainerForm>
      </FormScroll>

      <ButtonContainer>
        <Button
          title={isSubmitting ? "Cadastrando..." : "Cadastrar tarefa"}
          variant="filled"
          onPress={handleSubmit}
          disabled={!isFormValid || isSubmitting || isSuccessToastVisible}
        />
      </ButtonContainer>

      <Toast
        visible={isSuccessToastVisible}
        message="Tarefa criada com sucesso."
        onHide={() => {
          setIsSuccessToastVisible(false)
          navigation.goBack()
        }}
      />
    </Container>
  )
}
