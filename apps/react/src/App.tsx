import {
  DsButton,
  DsLink,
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
    </main>
  );
}
