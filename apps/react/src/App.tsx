import {
  DsButton,
  DsCheckbox,
  DsInput,
  DsLink,
  DsSelect,
  DsTextBody,
  DsTextHeading,
} from "@failtedesign/react";
import {
  AddIcon,
  CalendarIcon,
  ChevronRightIcon,
  CloseIcon,
  SuccessIcon,
} from "@failtedesign/react/icons";
import { useState } from "react";

// A timetable page that uses every component, most of their props, and some
// icons, so Hydrometer has something real to scan.
const travelers = [1, 2, 3, 4].map((value) => ({
  value,
  label: String(value),
}));

// A booking form. It never asks for a password, and every field turns autofill
// off, so the browser never fills in a saved sign-in or personal details.
function Booking() {
  const [count, setCount] = useState<string | number | null>(null);
  const [sent, setSent] = useState("");

  return (
    <form
      style={{ display: "grid", gap: 16 }}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSent(`${data.get("name")}, ${count ?? "no"} travelers`);
      }}
    >
      <DsTextHeading level="h2" size="h4" text="Book seats" />
      <DsInput
        label="Full name"
        name="name"
        autoComplete="off"
        required
        helpText="As it's written on your railcard."
      />
      <DsInput
        label="Railcard number"
        name="railcard"
        autoComplete="off"
        maxLength={12}
        defaultValue="RC-"
      />
      <DsSelect
        label="Travelers"
        name="travelers"
        options={travelers}
        placeholder="Select number of travelers"
        value={count}
        onValueChange={setCount}
        required
      />
      <DsCheckbox label="Send me updates about my trip" name="updates" />
      <div style={{ display: "flex", gap: 8 }}>
        <DsButton label="Book" type="submit" />
        <DsButton label="Start again" hierarchy="secondary" type="reset" />
      </div>
      <DsTextBody treatment="helper" element="span" text={sent} />
    </form>
  );
}

export function App() {
  const [saving, setSaving] = useState(false);

  return (
    <main style={{ display: "grid", gap: 16, padding: 24, maxWidth: 640 }}>
      <DsTextHeading level="h1" text="Coast line timetable" />
      <DsTextBody text="Trains to the coast leave every hour from platform 4." />
      <DsTextBody treatment="helper" element="span">
        Children under 5 travel free. <SuccessIcon label="Free" />
      </DsTextBody>

      <DsTextHeading level="h2" size="h4">
        Plan your <em>trip</em>
      </DsTextHeading>
      <DsTextBody>
        <DsLink to="/timetable" text="See the timetable" /> before you travel,
        or <DsLink href="https://example.com/help" text="get help" newTab />.
      </DsTextBody>
      <DsLink
        to={{ pathname: "/tickets", search: "?day=today" }}
        size="large"
        leadingIcon={<CalendarIcon />}
        trailingIcon={<ChevronRightIcon />}
      >
        Buy a ticket for <strong>today</strong>
      </DsLink>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <DsButton
          label="Save trip"
          loading={saving}
          onClick={() => setSaving(true)}
        />
        <DsButton
          label="Add a stop"
          hierarchy="secondary"
          size="small"
          leadingIcon={<AddIcon />}
        />
        <DsButton label="Cancel trip" hierarchy="tertiary" state="danger" />
        <DsButton label="Approve" state="success" type="submit" />
        <DsButton label="Sold out" disabled />
        <DsButton label="Close" leadingIcon={<CloseIcon />} hideLabel />
      </div>
      <DsButton label="Continue" size="large" fullWidth />
      <Booking />
    </main>
  );
}
