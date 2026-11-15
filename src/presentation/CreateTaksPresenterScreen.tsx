import React, { useState } from "react";
import { Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { Dropdown } from "@/components/Dropdown/Dropdown";
import { DateRangePicker } from "@/components/DateRangeDropdown/DateRangeDropdown";
import { SelectionCard } from "@/components/SelectionCard/SelectionCard";
import { Button } from "@/components/Button/Button";
import { Toast } from "@/components/Toast/Toast";

import { taskOptions } from "@/constants/taskOptions";
import { recurrenceOptions } from "@/constants/recurrenceOptions";
import { createTaskUseCase } from "@/infrastructure/factories/taskFactory";
import type { TaskRoom } from "@/domain/entities/Task";
import theme from "@/theme/lightTheme";

import {
  Container,
  ContainerForm,
  SelectionGrid,
  Label,
  ButtonContainer,
  FormScroll,
} from "./CreateTaksPresenterScreen.styles";

export const CreateTaskPresenterScreen = () => {
  const navigation = useNavigation();

  const [task, setTask] = useState("");
  const [selectedRoom, setSelectedRoom] = useState<TaskRoom | "">("");
  const [recurrenceIntervalWeeks, setRecurrenceIntervalWeeks] = useState("");

  const [period, setPeriod] = useState({
    startDate: "",
    endDate: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessToastVisible, setIsSuccessToastVisible] = useState(false);

  const handleRoomChange = (room: TaskRoom) => {
    setSelectedRoom(room);
    setTask("");
  };

  const isFormValid =
    selectedRoom !== "" &&
    task !== "" &&
    period.startDate !== "" &&
    recurrenceIntervalWeeks !== "";

  const handleSubmit = async () => {
    if (!isFormValid || isSubmitting || isSuccessToastVisible) return;

    const recurrenceValue =
      recurrenceIntervalWeeks === "none"
        ? null
        : (Number(recurrenceIntervalWeeks) as 1 | 2 | 3 | 4);

    const payload = {
      room: selectedRoom,
      description: task,
      scheduledDate: period.startDate,
      recurrenceIntervalWeeks: recurrenceValue,
    };

    try {
      setIsSubmitting(true);

      console.log("Enviando criação de tarefa:", payload);

      await createTaskUseCase.execute(payload);
      setIsSuccessToastVisible(true);
    } catch (error) {
      Alert.alert(
        "Erro",
        error instanceof Error
          ? error.message
          : "Não foi possível cadastrar a tarefa.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container>
      <FormScroll showsVerticalScrollIndicator={false}>
        <ContainerForm>
          <Label>1. Onde será feito?</Label>

          <SelectionGrid>
            <SelectionCard
              label="Sala"
              icon={
                <Ionicons
                  name="tv-outline"
                  size={24}
                  color={theme.colors.black}
                />
              }
              selected={selectedRoom === "living_room"}
              onPress={() => handleRoomChange("living_room")}
            />

            <SelectionCard
              label="Cozinha"
              icon={
                <Ionicons
                  name="restaurant-outline"
                  size={24}
                  color={theme.colors.black}
                />
              }
              selected={selectedRoom === "kitchen"}
              onPress={() => handleRoomChange("kitchen")}
            />

            <SelectionCard
              label="Quarto"
              icon={
                <Ionicons
                  name="bed-outline"
                  size={24}
                  color={theme.colors.black}
                />
              }
              selected={selectedRoom === "bedroom"}
              onPress={() => handleRoomChange("bedroom")}
            />

            <SelectionCard
              label="Banheiro"
              icon={
                <Ionicons
                  name="water-outline"
                  size={24}
                  color={theme.colors.black}
                />
              }
              selected={selectedRoom === "bathroom"}
              onPress={() => handleRoomChange("bathroom")}
            />
          </SelectionGrid>

          <Dropdown
            label="2. Qual tarefa?"
            placeholder="Selecione a tarefa"
            options={taskOptions[selectedRoom] ?? []}
            value={task}
            onChange={setTask}
            disabled={!selectedRoom}
          />

          <DateRangePicker
            label="3. Quando?"
            placeholder="Selecione um dia"
            value={period}
            onChange={setPeriod}
          />

          <Dropdown
            label="4. Com que frequência?"
            placeholder="Selecione a frequência"
            options={recurrenceOptions}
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
          setIsSuccessToastVisible(false);
          navigation.goBack();
        }}
      />
    </Container>
  );
};
