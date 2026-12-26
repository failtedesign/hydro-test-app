import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import {
  DsButton,
  DsLink,
  DsTextBody,
  DsTextHeading,
} from "@failtedesign/angular";
import {
  AddIcon,
  CalendarIcon,
  ChevronRightIcon,
  CloseIcon,
  SuccessIcon,
} from "@failtedesign/angular/icons";

import { TripForm } from "./trip-form";

// A timetable page that uses every component, most of their inputs, and some
// icons, so Hydrometer has something real to scan.
@Component({
  selector: "app-root",
  imports: [DsButton, DsLink, DsTextBody, DsTextHeading, SuccessIcon, TripForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main style="display: grid; gap: 16px; padding: 24px; max-width: 640px">
      <ds-text-heading level="h1" text="Coast line timetable" />
      <ds-text-body
        text="Trains to the coast leave every hour from platform 4."
      />
      <ds-text-body treatment="helper" element="span">
        Children under 5 travel free. <ds-success-icon label="Free" />
      </ds-text-body>

      <ds-text-heading level="h2" size="h4">
        Plan your <em>trip</em>
      </ds-text-heading>
      <ds-text-body>
        <ds-link routerLink="/timetable" text="See the timetable" /> before you
        travel, or
        <ds-link href="https://example.com/help" text="get help" newTab />.
      </ds-text-body>
      <ds-link
        [routerLink]="['/tickets', 'today']"
        size="large"
        [leadingIcon]="CalendarIcon"
        [trailingIcon]="ChevronRightIcon"
      >
        Buy a ticket for <strong>today</strong>
      </ds-link>

      <div style="display: flex; flex-wrap: wrap; gap: 8px">
        <ds-button
          label="Save trip"
          [loading]="saving()"
          (click)="saving.set(true)"
        />
        <ds-button
          label="Add a stop"
          hierarchy="secondary"
          size="small"
          [leadingIcon]="AddIcon"
        />
        <ds-button label="Cancel trip" hierarchy="tertiary" state="danger" />
        <ds-button label="Approve" state="success" type="submit" />
        <ds-button label="Sold out" disabled />
        <ds-button label="Close" [leadingIcon]="CloseIcon" hideLabel />
      </div>
      <ds-button label="Continue" size="large" fullWidth />

      <app-trip-form />
    </main>
  `,
})
export class App {
  protected readonly AddIcon = AddIcon;
  protected readonly CalendarIcon = CalendarIcon;
  protected readonly ChevronRightIcon = ChevronRightIcon;
  protected readonly CloseIcon = CloseIcon;
  protected readonly saving = signal(false);
}
