import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { Container, ContainerForm, SelectionGrid, Label, ButtonContainer, FormScroll } from "./CreateTaksPresenterScreen.styles";
import { HeaderComponent } from "@/components/Header/Header";
import { Dropdown } from "@/components/Dropdown/Dropdown";
import { taskOptions } from "@/constants/taskOptions";
import { DateRangePicker } from "@/components/DateRangeDropdown/DateRangeDropdown";
import { SelectionCard } from "@/components/SelectionCard/SelectionCard";

import { Button } from "@/components/Button/Button";
import { recurrenceOptions } from "@/constants/recurrenceOptions";
import theme from "@/theme/lightTheme";

export const CreateTaskPresenterScreen = () => {
  const navigation = useNavigation();
  const [task, setTask] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("");

  const [period, setPeriod] = useState({
    startDate: "",
    endDate: "",
  });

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
              onPress={() => setSelectedRoom("living_room")}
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
              onPress={() => setSelectedRoom("kitchen")}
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
              onPress={() => setSelectedRoom("bedroom")}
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
              onPress={() => setSelectedRoom("bathroom")}
            />
          </SelectionGrid>

          <Dropdown
            label="2. Qual tarefa?"
            placeholder="Selecione a tarefa"
            options={taskOptions}
            value={task}
            onChange={setTask}
          />

          <DateRangePicker
            label="3. Quando?"
            placeholder="Selecione um dia ou período"
            value={period}
            onChange={setPeriod}
          />

          <Dropdown
            label="4. Com que frequência?"
            placeholder="Selecione a frequência"
            options={recurrenceOptions}
            value={task}
            onChange={setTask}
          />
        </ContainerForm>
      </FormScroll>

      <ButtonContainer>
        <Button
          title="Cadastrar tarefa"
          variant="filled"
          onPress={() => { }}
        />
      </ButtonContainer>
    </Container>
  );
}
