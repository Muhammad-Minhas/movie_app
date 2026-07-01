import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-5xl font-bold text-primary">MBH App</Text>
      {/* <Link href="/onboarding" className="text-lg text-primary">
        Onboarding
      </Link>
      <Link href="/movie/avengers" className="text-lg text-primary">
        Avengers Movie Details
      </Link> */}
    </View>
  );
}
