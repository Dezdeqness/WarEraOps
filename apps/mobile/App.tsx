import {StatusBar, useColorScheme} from 'react-native';
import {
    SafeAreaProvider,
} from 'react-native-safe-area-context';
import {App as SharedApp} from '@shared/ui';

function App() {
    const isDarkMode = useColorScheme() === 'dark';

    return (
        <SafeAreaProvider>
            <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'}/>
            <SharedApp/>
        </SafeAreaProvider>
    );
}

export default App;
