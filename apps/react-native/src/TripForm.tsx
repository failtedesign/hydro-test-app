import {
  DsButton,
  DsCheckbox,
  DsForm,
  DsInput,
  DsSelect,
  DsTextBody,
  DsTextHeading,
  useDsForm,
  useTokens,
} from "@failtedesign/react-native";
import { ChevronRightIcon } from "@failtedesign/react-native/icons";
import { useState } from "react";
import { View } from "react-native";

// A test app never asks for a sign-in, and never lets the phone fill one in:
// no password fields, and autofill is off on every field.
const autofillOff = {
  autoComplete: "off",
  importantForAutofill: "no",
  textContentType: "none",
} as const;

const seats = [
  { value: 1, label: "Window" },
  { value: 2, label: "Aisle" },
  { value: 3, label: "Table", disabled: true },
];

// Puts every field back the way it was when the form opened.
function StartAgain() {
  const form = useDsForm();
  return (
    <DsButton label="Start again" hierarchy="secondary" onPress={form.reset} />
  );
}

// A booking form with Input, Checkbox and Select, inside a DsForm.
export function TripForm() {
  const tokens = useTokens();
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [seat, setSeat] = useState<string | number | null>(null);
  const [terms, setTerms] = useState(false);
  const [tried, setTried] = useState(false);
  const booked = tried && terms;
  const codeError =
    code && !/^[A-Z0-9]{6}$/.test(code)
      ? "A Railcard code is 6 letters and numbers."
      : undefined;

  return (
    <DsForm style={{ gap: tokens.spacerMd }} onReset={() => setTried(false)}>
      <DsTextHeading level="h2" size="h4" text="Your trip" />
      <DsInput
        {...autofillOff}
        label="Full name"
        value={name}
        onValueChange={setName}
        returnKeyType="next"
        required
      />
      <DsInput
        {...autofillOff}
        label="Email for your tickets"
        type="email"
        helpText="We send your tickets here."
      />
      <DsInput
        {...autofillOff}
        label="Railcard code"
        size="small"
        autoCapitalize="characters"
        value={code}
        onValueChange={setCode}
        error={codeError}
      />
      <DsInput {...autofillOff} label="Travelers" type="number" size="large" />
      <DsInput
        {...autofillOff}
        label="Anything we should know?"
        maxLength={80}
        charactersLeftLabel="Characters left: {count}"
      />
      <DsSelect
        label="Seat"
        options={seats}
        placeholder="Choose a seat"
        value={seat}
        onValueChange={setSeat}
        helpText="Table seats are sold out."
      />
      <DsSelect
        label="Coach"
        size="small"
        options={["A", "B", "C"].map((value) => ({ value, label: value }))}
        defaultValue="B"
        required
      />
      <DsCheckbox label="Send me the timetable updates" defaultChecked />
      <DsCheckbox
        label="Bring a bike"
        size="large"
        helpText="Bikes go in coach A."
      />
      <DsCheckbox
        label="I accept the terms"
        checked={terms}
        onValueChange={setTerms}
        required
        error={tried && !terms ? "Accept the terms to book." : undefined}
      />
      <View
        style={{ flexDirection: "row", flexWrap: "wrap", gap: tokens.spacerSm }}
      >
        <DsButton
          label="Book"
          trailingIcon={<ChevronRightIcon />}
          onPress={() => setTried(true)}
        />
        <StartAgain />
      </View>
      {booked && <DsTextBody text="Your trip is booked." />}
    </DsForm>
  );
}
