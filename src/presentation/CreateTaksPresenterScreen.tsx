import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { HeaderComponent } from "@/components/Header/Header";
import { Dropdown } from "@/components/Dropdown/Dropdown";
import { DateRangePicker } from "@/components/DateRangeDropdown/DateRangeDropdown";
import { SelectionCard } from "@/components/SelectionCard/SelectionCard";
import { Button } from "@/components/Button/Button";

import { taskOptions } from "@/constants/taskOptions";
import { recurrenceOptions } from "@/constants/recurrenceOptions";
import theme from "@/theme/lightTheme";

import {
  Container,
  ContainerForm,
  SelectionGrid,
  Label,
  ButtonContainer,
  FormScroll
} from "./CreateTaksPresenterScreen.styles";

export const CreateTaskPresenterScreen = () => {
  const navigation = useNavigation();
  const [task, setTask] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("");
  const [recurrenceIntervalWeeks, setRecurrenceIntervalWeeks] = useState("");

  const [period, setPeriod] = useState({
    startDate: "",
    endDate: "",
  });

  const handleRoomChange = (room: string) => {
    setSelectedRoom(room);
    setTask("");
  }

  const isFormValid =
    selectedRoom !== "" &&
    task !== "" &&
    period.startDate !== "" &&
    period.endDate !== "" &&
    recurrenceIntervalWeeks !== "";

  return (
    <Container>
      <HeaderComponent
        onPress={() => navigation.goBack()}
        title="Criar tarefa"
      />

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
                  color={
                    selectedRoom === "living_room"
                      ? theme.colors.black
                      : theme.colors.black
                  }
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
                  color={
                    selectedRoom === "kitchen"
                      ? theme.colors.black
                      : theme.colors.black
                  }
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
                  color={
                    selectedRoom === "bedroom"
                      ? theme.colors.black
                      : theme.colors.black
                  }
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
                  color={
                    selectedRoom === "bathroom"
                      ? theme.colors.black
                      : theme.colors.black
                  }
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
          title="Cadastrar tarefa"
          variant="filled"
          onPress={() => { }}
          disabled={!isFormValid}
        />
      </ButtonContainer>
    </Container>
  );
}
