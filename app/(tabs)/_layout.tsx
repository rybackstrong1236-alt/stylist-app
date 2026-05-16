import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SymbolView } from 'expo-symbols';
import { Colors } from '@/constants/Colors';

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

interface TabIconProps {
  sfSymbol: string;
  ionicon: IoniconName;
  color: string;
  focused: boolean;
}

function TabIcon({ sfSymbol, ionicon, color, focused }: TabIconProps) {
  if (Platform.OS === 'ios') {
    return (
      <SymbolView
        name={sfSymbol as any}
        size={24}
        tintColor={color}
        weight={focused ? 'semibold' : 'regular'}
      />
    );
  }
  return <Ionicons name={ionicon} size={24} color={color} />;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.tabBarActive,
        tabBarInactiveTintColor: Colors.tabBarInactive,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
        },
        headerStyle: { backgroundColor: Colors.background },
        headerTintColor: Colors.textPrimary,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Today',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon sfSymbol="sun.max" ionicon="sunny-outline" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="wardrobe"
        options={{
          title: 'Wardrobe',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon sfSymbol="tshirt" ionicon="shirt-outline" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="try-on"
        options={{
          title: 'Try On',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon sfSymbol="camera.viewfinder" ionicon="scan-outline" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="ask-ai"
        options={{
          title: 'Ask AI',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon sfSymbol="sparkles" ionicon="sparkles-outline" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="lookbook"
        options={{
          title: 'Lookbook',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon sfSymbol="book.closed" ionicon="book-outline" color={color} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
