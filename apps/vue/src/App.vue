<template>
  <main class="page">
    <DsTextHeading level="h1" text="Book a trip to the coast" />
    <DsTextBody>
      Trains leave every hour from platform 4.
      <DsLink :to="{ path: '/timetable' }" text="See the timetable" /> or
      <DsLink href="https://example.com/help" text="get help" new-tab />.
    </DsTextBody>

    <DsNotification
      v-if="!dismissed"
      state="warning"
      text="Engineering works close the line on Sunday."
      dismissible
      @dismiss="dismissed = true"
    />

    <form class="form" @submit.prevent="booked = true">
      <DsTextHeading level="h2" size="h4" text="Your trip" />
      <DsInput v-model="name" label="Full name" required autocomplete="off" />
      <!-- A test app never asks for a sign-in, and never lets the browser
           fill one in: no password fields, and autofill is off. -->
      <DsInput
        v-model="email"
        type="email"
        label="Email for your tickets"
        help-text="We send your tickets here."
        autocomplete="off"
      />
      <DsInput
        v-model="code"
        label="Railcard code"
        size="small"
        autocomplete="off"
        :error="code && code.length < 6 ? 'Use 6 characters or more.' : undefined"
      />
      <DsSelect
        v-model="station"
        label="From"
        placeholder="Choose a station"
        :options="stations"
        required
      />
      <DsRadioSet
        v-model="ticket"
        label="Ticket"
        :options="[
          { value: 'single', label: 'Single' },
          { value: 'return', label: 'Return' },
          { value: 'season', label: 'Season', disabled: true },
        ]"
      />
      <DsCheckboxSet
        v-model="extras"
        label="Extras"
        :options="[
          { value: 'bike', label: 'Bike space' },
          { value: 'seat', label: 'Seat reservation' },
        ]"
      />
      <DsTextarea
        v-model="notes"
        label="Anything we should know?"
        :max-length="200"
        :rows="2"
        :max-rows="6"
      />
      <DsCheckbox v-model="terms" label="I accept the terms" required />
      <DsTextBody treatment="helper" element="span">
        You can cancel for free up to a day before.
        <SuccessIcon label="Free" />
      </DsTextBody>

      <DsButtonSet>
        <DsButton
          label="Clear"
          hierarchy="tertiary"
          state="danger"
          :leading-icon="CloseIcon"
          type="reset"
        />
        <DsButton
          label="Check prices"
          hierarchy="secondary"
          :trailing-icon="ChevronRightIcon"
          @click="checking = true"
        />
        <DsButton label="Book" type="submit" :loading="checking" />
      </DsButtonSet>
    </form>

    <DsLoader v-if="checking" label="Checking prices" size="small" />
    <DsLink
      :to="{ path: '/tickets', query: { day: 'today' } }"
      size="large"
      :leading-icon="CalendarIcon"
    >
      Buy a ticket for <strong>today</strong>
    </DsLink>

    <DsModal v-model:open="booked" title="Trip booked">
      <DsTextBody :text="`Thanks, ${name || 'traveler'}. Your tickets are on the way.`" />
      <template #actions>
        <DsButton label="Done" @click="booked = false" />
      </template>
    </DsModal>
  </main>
</template>

<script setup lang="ts">
import {
  DsButton,
  DsButtonSet,
  DsCheckbox,
  DsCheckboxSet,
  DsInput,
  DsLink,
  DsLoader,
  DsModal,
  DsNotification,
  DsRadioSet,
  DsSelect,
  DsTextarea,
  DsTextBody,
  DsTextHeading,
} from "@failtedesign/vue";
import {
  CalendarIcon,
  ChevronRightIcon,
  CloseIcon,
  SuccessIcon,
} from "@failtedesign/vue/icons";
import { ref } from "vue";

// A booking page that uses every component, most of their props, and some
// icons, so Hydrometer has something real to scan.
const stations = [
  { value: "central", label: "Central" },
  { value: "harbor", label: "Harbor" },
  { value: "airport", label: "Airport" },
];

const name = ref("");
const email = ref("");
const code = ref("");
const station = ref<string>();
const ticket = ref("single");
const extras = ref<string[]>([]);
const notes = ref("");
const terms = ref(false);
const dismissed = ref(false);
const checking = ref(false);
const booked = ref(false);
</script>

<style scoped>
.page,
.form {
  display: grid;
  gap: 16px;
}
.page {
  max-width: 640px;
  padding: 24px;
}
</style>
