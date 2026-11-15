import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { ApartmentSetupPresenterScreen } from "@/presentation/ApartmentSetupPresenterScreen";
import { CreateApartmentPresenterScreen } from "@/presentation/CreateApartmentPresenterScreen";
import { JoinApartmentPresenterScreen } from "@/presentation/JoinApartmentPresenterScreen";
import { DashboardPresenterScreen } from "@/presentation/DashboardPresenterScreen";
import { CreateTaskPresenterScreen } from "@/presentation/CreateTaksPresenterScreen";
import { StartPresenterScreen } from "@/presentation/StartPresenterScreen";
import { RegisterPresenterScreen } from "@/presentation/RegisterPresenterScreen";
import { LoginPresenterScreen } from "@/presentation/LoginPresenterScreen";
import { HistoryPresenterScreen } from "@/presentation/HistoryPresenterScreen";
import { ProfilePresenterScreen } from "@/presentation/ProfilePresenterScreen";
import { HeaderComponent } from "@/components/Header/Header";

import { getSessionUseCase, getMyApartmentUseCase, logoutUseCase } from "@/infrastructure/factories/authFactory";
import { ApiError } from "@/infrastructure/api/api";

import theme from "@/theme/lightTheme";

const Stack = createNativeStackNavigator();

type InitialRoute = "Start" | "Dashboard" | "ApartmentSetup";

type StackHeaderProps = {
  navigation: any;
  route: {
    name: string;
  };
};

const headerTitles: Record<string, string> = {
  CreateTask: "Criar tarefa",
  History: "Histórico",
};

const fallbackRoutes: Record<string, string | undefined> = {
  Register: "Start",
  Login: "Start",
  ApartmentSetup: "Start",
  CreateApartment: "ApartmentSetup",
  JoinApartment: "ApartmentSetup",
  CreateTask: "Dashboard",
  History: "Dashboard",
  Profile: "Dashboard",
};

const StackHeader = ({ navigation, route }: StackHeaderProps) => {
  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    const fallbackRoute = fallbackRoutes[route.name];

    if (fallbackRoute) {
      navigation.navigate(fallbackRoute);
    }
  };

  return (
    <HeaderComponent
      title={headerTitles[route.name] ?? ""}
      onPress={handleBack}
    />
  );
};

export const StackRoutes = () => {
  const [initialRoute, setInitialRoute] = useState<InitialRoute | null>(null);
  const [initializationError, setInitializationError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const initializeSession = async () => {
      try {
        const token = await getSessionUseCase.execute();

        if (!token) {
          if (isMounted) {
            setInitialRoute("Start");
          }

          return;
        }

        const apartment = await getMyApartmentUseCase.execute();

        if (isMounted) {
          setInitialRoute(
            apartment ? "Dashboard" : "ApartmentSetup",
          );
        }
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          await logoutUseCase.execute().catch(() => undefined);

          if (isMounted) {
            setInitialRoute("Start");
          }

          return;
        }

        if (isMounted) {
          setInitializationError(true);
        }
      }
    };

    initializeSession();

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  if (initializationError) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 24,
          backgroundColor: theme.colors.white,
        }}
      >
        <Text
          style={{
            fontSize: theme.font_size.md,
            color: theme.colors.black,
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          Não foi possível verificar sua sessão. Verifique sua conexão e tente novamente.
        </Text>

        <Pressable
          onPress={() => {
            setInitializationError(false);
            setInitialRoute(null);
            setRetryCount((current) => current + 1);
          }}
          style={{
            backgroundColor: theme.colors.primary,
            paddingVertical: 12,
            paddingHorizontal: 24,
            borderRadius: 8,
          }}
        >
          <Text
            style={{
              color: theme.colors.black,
              fontWeight: "700",
            }}
          >
            Tentar novamente
          </Text>
        </Pressable>
      </View>
    );
  }

  if (!initialRoute) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: theme.colors.white,
        }}
      >
        <ActivityIndicator
          size="large"
          color={theme.colors.primary}
        />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{
          headerShown: true,
          header: (props) => <StackHeader {...props} />,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen
          name="Start"
          component={StartPresenterScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Register"
          component={RegisterPresenterScreen}
        />

        <Stack.Screen
          name="Login"
          component={LoginPresenterScreen}
        />

        <Stack.Screen
          name="ApartmentSetup"
          component={ApartmentSetupPresenterScreen}
        />

        <Stack.Screen
          name="CreateApartment"
          component={CreateApartmentPresenterScreen}
        />

        <Stack.Screen
          name="JoinApartment"
          component={JoinApartmentPresenterScreen}
        />

        <Stack.Screen
          name="Dashboard"
          component={DashboardPresenterScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="CreateTask"
          component={CreateTaskPresenterScreen}
        />

        <Stack.Screen
          name="History"
          component={HistoryPresenterScreen}
        />

        <Stack.Screen
          name="Profile"
          component={ProfilePresenterScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
