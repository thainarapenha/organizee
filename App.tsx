import { ThemeProvider } from 'styled-components/native';
import theme from '@/theme/lightTheme';
import { StackRoutes } from '@/routes/stackRoutes';
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider theme={theme}>
        <StackRoutes />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}