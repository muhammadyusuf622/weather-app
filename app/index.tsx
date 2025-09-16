import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { WebView } from "react-native-webview";
import * as Location from "expo-location";

export default function Index() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        await Location.getCurrentPositionAsync({});
      }
      setLoading(false);
    })();
  }, []);

  return (
    <View style={styles.container}>
      <WebView
        javaScriptEnabled={true}
        source={{ uri: "https://the-weather-project-pi.vercel.app/" }}
        startInLoadingState
        renderLoading={() => <ActivityIndicator size="large" color="blue" />}
      />

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="blue" />
          <Text style={styles.loadingText}>📍 Location olinmoqda...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject, // butun ekran qoplash
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.8)", // yarim oq fon
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#333",
  },
});
