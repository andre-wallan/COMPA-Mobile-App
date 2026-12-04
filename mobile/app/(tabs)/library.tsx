import { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { Image, Linking, Pressable, StyleSheet, Text, View } from "react-native";

import { Card } from "../../src/components/Card";
import { Screen } from "../../src/components/Screen";
import { resources } from "../../src/data/content";
import { colors } from "../../src/theme";

export default function LibraryScreen() {
  const [studyNotePhoto, setStudyNotePhoto] = useState<string | null>(null);
  const [cameraBusy, setCameraBusy] = useState(false);
  const [cameraMessage, setCameraMessage] = useState("");

  async function captureStudyNote() {
    setCameraBusy(true);
    setCameraMessage("");
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        setCameraMessage("Camera access is off. Enable it in Settings to capture a note.");
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        setStudyNotePhoto(result.assets[0].uri);
        setCameraMessage("Preview ready. This photo stays on your device for this session.");
      }
    } catch (error) {
      setCameraMessage(
        error instanceof Error ? `Couldn't open the camera: ${error.message}` : "Couldn't open the camera. Please try again."
      );
    } finally {
      setCameraBusy(false);
    }
  }

  return (
    <Screen>
      <Text style={styles.title}>Digital Library</Text>
      <Text style={styles.subtitle}>Trusted learning resources for independent study.</Text>
      <Card>
        <Text style={styles.resourceTitle}>Capture a study note</Text>
        <Text style={styles.description}>
          Take a photo of a page or whiteboard to keep a quick preview while you study. Photos are not uploaded or saved to your account.
        </Text>
        <Pressable
          accessibilityRole="button"
          disabled={cameraBusy}
          style={[styles.linkButton, cameraBusy && styles.disabledButton]}
          onPress={captureStudyNote}
        >
          <Text style={styles.linkText}>{cameraBusy ? "Opening camera..." : "Take a photo"}</Text>
        </Pressable>
        {cameraMessage ? <Text style={styles.cameraMessage}>{cameraMessage}</Text> : null}
        {studyNotePhoto ? (
          <View style={styles.photoPreview}>
            <Image
              source={{ uri: studyNotePhoto }}
              style={styles.photo}
              resizeMode="cover"
              accessibilityLabel="Captured study note preview"
            />
            <Pressable
              accessibilityRole="button"
              style={styles.removeButton}
              onPress={() => {
                setStudyNotePhoto(null);
                setCameraMessage("");
              }}
            >
              <Text style={styles.removeText}>Remove preview</Text>
            </Pressable>
          </View>
        ) : null}
      </Card>
      <View style={styles.list}>
        {resources.map((resource) => (
          <Card key={resource.id}>
            <Text style={styles.subject}>{resource.subject}</Text>
            <Text style={styles.resourceTitle}>{resource.title}</Text>
            <Text style={styles.description}>{resource.description}</Text>
            <Pressable style={styles.linkButton} onPress={() => Linking.openURL(resource.url)}>
              <Text style={styles.linkText}>Open resource</Text>
            </Pressable>
          </Card>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 26, fontWeight: "800" },
  subtitle: { color: colors.muted, marginTop: 6, marginBottom: 18, lineHeight: 21 },
  list: { gap: 10 },
  subject: { color: colors.primary, fontSize: 12, fontWeight: "800", textTransform: "uppercase" },
  resourceTitle: { color: colors.text, fontSize: 17, fontWeight: "800", marginTop: 5 },
  description: { color: colors.muted, lineHeight: 20, marginTop: 6 },
  linkButton: { alignSelf: "flex-start", marginTop: 14, backgroundColor: colors.primarySoft, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 },
  linkText: { color: colors.primaryDark, fontWeight: "800" },
  disabledButton: { opacity: 0.6 },
  cameraMessage: { color: colors.muted, lineHeight: 20, marginTop: 10 },
  photoPreview: { marginTop: 14 },
  photo: { width: "100%", height: 220, borderRadius: 10, backgroundColor: colors.border },
  removeButton: { alignSelf: "flex-start", marginTop: 10, paddingVertical: 6 },
  removeText: { color: colors.danger, fontWeight: "700" },
});
