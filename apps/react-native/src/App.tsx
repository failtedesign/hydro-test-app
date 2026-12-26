import { Outfit_400Regular, Outfit_700Bold } from "@expo-google-fonts/outfit";
import {
  DsButton,
  DsLink,
  DsProvider,
  DsTextBody,
  DsTextHeading,
  useTokens,
} from "@failtedesign/react-native";
import {
  AddIcon,
  CalendarIcon,
  ChevronRightIcon,
  CloseIcon,
  SuccessIcon,
} from "@failtedesign/react-native/icons";
import { useFonts } from "expo-font";
import { useState } from "react";
import { Alert, ScrollView, View } from "react-native";

import { TripForm } from "./TripForm";

// A timetable screen that uses every component, most of their props, and some
// icons, so Hydrometer has something real to scan.
function Timetable() {
  const tokens = useTokens();
  const [saving, setSaving] = useState(false);

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      style={{ backgroundColor: tokens.surfacePage }}
      contentContainerStyle={{ gap: tokens.spacerMd, padding: tokens.spacerLg }}
    >
      <DsTextHeading level="h1" text="Coast line timetable" />
      <DsTextBody text="Trains to the coast leave every hour from platform 4." />
      <View style={{ flexDirection: "row", gap: tokens.spacerXs }}>
        <DsTextBody treatment="helper" text="Children under 5 travel free." />
        <SuccessIcon label="Free" />
      </View>

      <DsTextHeading level="h2" size="h4" text="Plan your trip" />
      <DsTextBody>
        <DsLink href="/timetable" text="See the timetable" /> before you travel,
        or <DsLink href="https://example.com/help" text="get help" />.
      </DsTextBody>
      <DsLink
        href="/tickets?day=today"
        size="large"
        leadingIcon={<CalendarIcon />}
        trailingIcon={<ChevronRightIcon />}
        text="Buy a ticket for today"
      />

      <View
        style={{ flexDirection: "row", flexWrap: "wrap", gap: tokens.spacerSm }}
      >
        <DsButton
          label="Save trip"
          loading={saving}
          loadingLabel="Saving your trip"
          onPress={() => setSaving(true)}
        />
        <DsButton
          label="Add a stop"
          hierarchy="secondary"
          size="small"
          leadingIcon={<AddIcon />}
        />
        <DsButton label="Cancel trip" hierarchy="tertiary" state="danger" />
        <DsButton label="Approve" state="success" />
        <DsButton label="Sold out" disabled />
        <DsButton label="Close" leadingIcon={<CloseIcon />} hideLabel />
      </View>
      <DsButton label="Continue" size="large" fullWidth />

      <TripForm />
    </ScrollView>
  );
}

export function App() {
  // The Fáilte theme uses Outfit. The components find each weight by the
  // name of its file.
  const [loaded] = useFonts({
    "Outfit-Regular": Outfit_400Regular,
    "Outfit-Bold": Outfit_700Bold,
  });
  if (!loaded) return null;
  return (
    <DsProvider
      theme="failte"
      // There's one screen, so an address in the app only says where it goes.
      navigate={(href) => Alert.alert("Go to", href)}
    >
      <Timetable />
    </DsProvider>
  );
}
