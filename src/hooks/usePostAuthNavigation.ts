import { useNavigation } from "@react-navigation/native"
import type { NativeStackNavigationProp } from "@react-navigation/native-stack"

import { getMyApartmentUseCase } from "@/infrastructure/factories/authFactory"

type AuthNavigation = NativeStackNavigationProp<
  ReactNavigation.RootParamList & Record<string, undefined>
>

export const usePostAuthNavigation = () => {
  const navigation = useNavigation<AuthNavigation>()

  const navigateAfterAuthentication = async () => {
    const apartment = await getMyApartmentUseCase.execute()

    navigation.replace(apartment ? "Dashboard" : "ApartmentSetup")
  }

  return { navigateAfterAuthentication }
}
