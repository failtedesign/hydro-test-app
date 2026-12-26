import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from "@angular/core";
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import {
  DsButton,
  DsCheckbox,
  DsInput,
  DsSelect,
  DsTextHeading,
  type SelectOption,
} from "@failtedesign/angular";
import { ChevronRightIcon, CloseIcon } from "@failtedesign/angular/icons";

// A booking form with Input, Checkbox and Select, in a Reactive form. A test
// app never asks for a sign-in, and never lets the browser fill one in: no
// password fields, and autofill is off.
@Component({
  selector: "app-trip-form",
  imports: [
    ReactiveFormsModule,
    DsButton,
    DsCheckbox,
    DsInput,
    DsSelect,
    DsTextHeading,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form
      [formGroup]="trip"
      autocomplete="off"
      style="display: grid; gap: 16px"
      (ngSubmit)="booked.set(true)"
    >
      <ds-text-heading level="h2" size="h4" text="Your trip" />
      <ds-input
        label="Full name"
        name="name"
        autocomplete="off"
        formControlName="name"
        required
      />
      <ds-input
        label="Email for your tickets"
        type="email"
        name="email"
        helpText="We send your tickets here."
        autocomplete="off"
        formControlName="email"
      />
      <ds-input
        label="Railcard code"
        size="small"
        autocomplete="off"
        formControlName="code"
        [error]="codeError()"
      />
      <ds-input
        label="Travelers"
        type="number"
        size="large"
        autocomplete="off"
        inputmode="numeric"
        [min]="1"
        [max]="9"
        formControlName="travelers"
      />
      <ds-input
        label="Anything we should know?"
        autocomplete="off"
        [maxLength]="80"
        formControlName="notes"
      />
      <ds-input label="Booking reference" value="CL-2048" readOnly />
      <ds-select
        label="From"
        name="from"
        autocomplete="off"
        placeholder="Choose a station"
        [options]="stations"
        formControlName="from"
        required
      />
      <ds-select
        label="Seats"
        size="small"
        helpText="Season tickets are sold at the station."
        [options]="seats"
        formControlName="seats"
      />
      <ds-checkbox
        label="Choose every extra"
        [checked]="allExtras()"
        [indeterminate]="someExtras()"
        (checkedChange)="chooseExtras($event)"
      />
      <ds-checkbox label="Bike space" size="small" formControlName="bike" />
      <ds-checkbox
        label="Seat reservation"
        size="small"
        formControlName="seat"
      />
      <ds-checkbox
        label="I accept the terms"
        helpText="You can cancel for free up to a day before."
        formControlName="terms"
        required
      />
      <ds-checkbox label="Sold out: first class" disabled />

      <div style="display: flex; flex-wrap: wrap; gap: 8px">
        <ds-button
          label="Clear"
          hierarchy="tertiary"
          state="danger"
          [leadingIcon]="CloseIcon"
          type="reset"
        />
        <ds-button
          label="Check prices"
          hierarchy="secondary"
          [trailingIcon]="ChevronRightIcon"
        />
        <ds-button label="Book" type="submit" />
      </div>
    </form>
  `,
})
export class TripForm {
  protected readonly ChevronRightIcon = ChevronRightIcon;
  protected readonly CloseIcon = CloseIcon;
  protected readonly booked = signal(false);

  protected readonly stations: SelectOption[] = [
    { value: "central", label: "Central" },
    { value: "harbor", label: "Harbor" },
    { value: "airport", label: "Airport", disabled: true },
  ];
  protected readonly seats: SelectOption[] = [
    { value: 1, label: "Window" },
    { value: 2, label: "Aisle" },
  ];

  // nonNullable keeps these starting values when the form is reset.
  protected readonly trip = inject(NonNullableFormBuilder).group({
    name: ["", Validators.required],
    email: ["", Validators.email],
    code: [""],
    travelers: [1],
    notes: [""],
    from: [null as string | null, Validators.required],
    seats: [1 as number | null],
    bike: [false],
    seat: [false],
    terms: [false, Validators.requiredTrue],
  });

  private readonly extras = signal({ bike: false, seat: false });

  constructor() {
    this.trip.valueChanges.subscribe(({ bike, seat }) =>
      this.extras.set({ bike: !!bike, seat: !!seat }),
    );
  }

  protected allExtras() {
    const { bike, seat } = this.extras();
    return bike && seat;
  }

  protected someExtras() {
    const { bike, seat } = this.extras();
    return bike !== seat;
  }

  protected chooseExtras(checked: boolean) {
    this.trip.patchValue({ bike: checked, seat: checked });
  }

  protected codeError() {
    const code = this.trip.controls.code.value;
    return code && code.length < 6 ? "Use 6 characters or more." : undefined;
  }
}
