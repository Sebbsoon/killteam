import * as React from 'react';
import { PaperProvider, BottomNavigation, Appbar, MD3DarkTheme, DefaultTheme, } from 'react-native-paper';
import WeaponRules from './screens/WeaponRules';
import JointOps from './screens/JointOps';
import { StatusBar } from 'react-native';

const App = () => {
  const [index, setIndex] = React.useState(0);

  const [routes] = React.useState([
    { key: 'weaponRules', title: 'Weapon Rules', focusedIcon: 'sword-cross' },
    { key: 'jointOps', title: 'Joint Ops', focusedIcon: 'account-group' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    weaponRules: WeaponRules,
    jointOps: JointOps,
  });

  const Theme = {
    ...DefaultTheme,
    roundness: 0
  }
  const DarkTheme = {
    ...MD3DarkTheme,
    roundness: 0,
    colors: {
      ...MD3DarkTheme.colors,
      secondaryContainer: '#f08928ff',
      onSecondaryContainer: '#0f0f0fff'

    },
    fonts: {
      ...MD3DarkTheme.fonts,
      labelSmall: {
        fontSize: 5
      },
      labelMedium: {
        fontSize: 15
      },
      labelLarge: {
        fontSize: 30
      },
      bodySmall: {
        fontSize: 10
      },
      titleSmall: {
        fontSize: 10
      }

    }
  }
  return (
    <PaperProvider theme={DarkTheme}>
      <StatusBar />
      <Appbar dark>
        <Appbar.Header>
          <Appbar.Content title=" App" />
        </Appbar.Header>
      </Appbar>
      <BottomNavigation
        navigationState={{ index, routes }}
        onIndexChange={setIndex}
        renderScene={renderScene}
        shifting={false}
        labeled={true}
      />
    </PaperProvider>
  );
};

export default App;
