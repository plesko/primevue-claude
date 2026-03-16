<template>
  <div class="p-4 max-w-6xl mx-auto space-y-12">
    <header>
      <h1 class="text-3xl font-bold mb-1">Component Library Showcase</h1>
      <p style="color: var(--p-text-muted-color)">Living showcase · Vue 3 + PrimeVue + custom design tokens</p>
      <div class="mt-3 flex gap-2">
        <AppButton label="Toggle Dark Mode" icon="pi pi-moon" severity="secondary" @click="toggleDark" />
      </div>
    </header>

    <!-- BUTTONS -->
    <section>
      <h2 class="text-xl font-semibold mb-4">Button</h2>
      <div class="flex flex-wrap gap-3">
        <AppButton label="Default" />
        <AppButton label="Secondary" severity="secondary" />
        <AppButton label="Success" severity="success" />
        <AppButton label="Info" severity="info" />
        <AppButton label="Warning" severity="warn" />
        <AppButton label="Danger" severity="danger" />
        <AppButton label="Outlined" variant="outlined" />
        <AppButton label="Text" variant="text" />
        <AppButton label="Loading" :loading="true" />
        <AppButton label="Icon" icon="pi pi-check" />
        <AppButton label="Rounded" :rounded="true" />
        <AppToggleButton v-model="toggleVal" onLabel="On" offLabel="Off" />
        <AppSelectButton v-model="selectVal" :options="['Day','Week','Month']" />
      </div>
    </section>

    <!-- FORM -->
    <section>
      <h2 class="text-xl font-semibold mb-4">Form</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="flex flex-col gap-2">
          <label>InputText</label>
          <AppInputText v-model="textVal" placeholder="Type something…" />
        </div>
        <div class="flex flex-col gap-2">
          <label>InputNumber</label>
          <AppInputNumber v-model="numVal" placeholder="0" />
        </div>
        <div class="flex flex-col gap-2">
          <label>Select</label>
          <AppSelect v-model="selectCity" :options="cities" optionLabel="name" placeholder="Select city" />
        </div>
        <div class="flex flex-col gap-2">
          <label>MultiSelect</label>
          <AppMultiSelect v-model="multiVal" :options="cities" optionLabel="name" placeholder="Select cities" />
        </div>
        <div class="flex flex-col gap-2">
          <label>DatePicker</label>
          <AppDatePicker v-model="dateVal" />
        </div>
        <div class="flex flex-col gap-2">
          <label>Password</label>
          <AppPassword v-model="passVal" :feedback="true" />
        </div>
        <div class="flex flex-col gap-2">
          <label>AutoComplete</label>
          <AppAutoComplete v-model="autoVal" :suggestions="autoSuggestions" @complete="autoSearch" />
        </div>
        <div class="flex flex-col gap-2">
          <label>Textarea</label>
          <AppTextarea v-model="textareaVal" rows="3" placeholder="Enter text…" style="width:100%" />
        </div>
        <div class="flex items-center gap-3">
          <AppCheckbox v-model="checkVal" inputId="cb1" :binary="true" />
          <label for="cb1">Checkbox</label>
        </div>
        <div class="flex items-center gap-3">
          <AppToggleSwitch v-model="switchVal" />
          <label>Toggle Switch</label>
        </div>
        <div class="flex flex-col gap-2">
          <label>Rating</label>
          <AppRating v-model="ratingVal" />
        </div>
        <div class="flex flex-col gap-2">
          <label>Slider</label>
          <AppSlider v-model="sliderVal" />
        </div>
        <div class="flex flex-col gap-2">
          <label>Knob</label>
          <AppKnob v-model="knobVal" />
        </div>
        <div class="flex flex-col gap-2">
          <label>InputOtp</label>
          <AppInputOtp v-model="otpVal" :length="4" />
        </div>
      </div>
    </section>

    <!-- PANEL -->
    <section>
      <h2 class="text-xl font-semibold mb-4">Panel</h2>
      <div class="space-y-4">
        <AppAccordion>
          <AppAccordionPanel value="0">
            <AppAccordionHeader>Section 1</AppAccordionHeader>
            <AppAccordionContent>
              <p>Content for section 1.</p>
            </AppAccordionContent>
          </AppAccordionPanel>
          <AppAccordionPanel value="1">
            <AppAccordionHeader>Section 2</AppAccordionHeader>
            <AppAccordionContent>
              <p>Content for section 2.</p>
            </AppAccordionContent>
          </AppAccordionPanel>
        </AppAccordion>

        <AppCard style="max-width:320px">
          <template #title>Card Title</template>
          <template #subtitle>Card subtitle</template>
          <template #content><p>Card content goes here.</p></template>
          <template #footer>
            <AppButton label="Action" size="small" />
          </template>
        </AppCard>

        <AppFieldset legend="Fieldset">
          <p>Content inside a fieldset.</p>
        </AppFieldset>

        <AppTabs value="0">
          <AppTabList>
            <AppTab value="0">Tab 1</AppTab>
            <AppTab value="1">Tab 2</AppTab>
            <AppTab value="2">Tab 3</AppTab>
          </AppTabList>
          <AppTabPanels>
            <AppTabPanel value="0">Panel 1 content</AppTabPanel>
            <AppTabPanel value="1">Panel 2 content</AppTabPanel>
            <AppTabPanel value="2">Panel 3 content</AppTabPanel>
          </AppTabPanels>
        </AppTabs>
      </div>
    </section>

    <!-- DATA -->
    <section>
      <h2 class="text-xl font-semibold mb-4">Data</h2>
      <AppDataTable :value="tableData" :paginator="true" :rows="5">
        <AppColumn field="name" header="Name" sortable />
        <AppColumn field="role" header="Role" sortable />
        <AppColumn field="status" header="Status">
          <template #body="{ data }">
            <AppTag :value="data.status" :severity="data.status === 'Active' ? 'success' : 'secondary'" />
          </template>
        </AppColumn>
      </AppDataTable>
    </section>

    <!-- OVERLAY -->
    <section>
      <h2 class="text-xl font-semibold mb-4">Overlay</h2>
      <div class="flex flex-wrap gap-3">
        <AppButton label="Open Dialog" @click="dialogVisible = true" />
        <AppButton label="Show Toast" severity="secondary" @click="showToast" />
        <AppButton label="Popover" severity="secondary" @click="popoverRef?.toggle($event)" />
      </div>
      <AppDialog v-model:visible="dialogVisible" header="Example Dialog" :style="{ width: '400px' }" :modal="true">
        <p>Dialog body content.</p>
        <template #footer>
          <AppButton label="Close" @click="dialogVisible = false" />
        </template>
      </AppDialog>
      <AppPopover ref="popoverRef">
        <p class="p-2">Popover content</p>
      </AppPopover>
    </section>

    <!-- MISC -->
    <section>
      <h2 class="text-xl font-semibold mb-4">Misc</h2>
      <div class="flex flex-wrap items-center gap-4">
        <AppAvatar label="AV" shape="circle" />
        <AppAvatar icon="pi pi-user" shape="circle" />
        <AppBadge value="4" />
        <AppChip label="Chip" icon="pi pi-check" :removable="true" />
        <AppTag value="Tag" severity="success" icon="pi pi-check" />
        <AppTag value="Warning" severity="warn" />
        <AppSkeleton width="10rem" height="2rem" />
        <AppProgressBar :value="progressVal" style="width:200px;height:8px" />
      </div>
      <div class="mt-4">
        <AppProgressSpinner style="width:50px;height:50px" />
      </div>
    </section>

    <!-- MESSAGES -->
    <section>
      <h2 class="text-xl font-semibold mb-4">Messages</h2>
      <div class="space-y-3">
        <AppMessage severity="info">Info — something to know.</AppMessage>
        <AppMessage severity="success">Success — action completed.</AppMessage>
        <AppMessage severity="warn">Warning — please review.</AppMessage>
        <AppMessage severity="error">Error — something went wrong.</AppMessage>
      </div>
    </section>

    <!-- MENU -->
    <section>
      <h2 class="text-xl font-semibold mb-4">Menu</h2>
      <AppBreadcrumb :home="breadcrumbHome" :model="breadcrumbItems" />
    </section>

    <AppToast />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useToast } from 'primevue/usetoast'

import {
  AppButton, AppToggleButton, AppSelectButton,
  AppInputText, AppInputNumber, AppInputOtp,
  AppSelect, AppMultiSelect, AppDatePicker,
  AppPassword, AppAutoComplete, AppTextarea,
  AppCheckbox, AppToggleSwitch, AppRating,
  AppSlider, AppKnob,
  AppAccordion, AppAccordionPanel, AppAccordionHeader, AppAccordionContent,
  AppCard, AppFieldset,
  AppTabs, AppTabList, AppTab, AppTabPanels, AppTabPanel,
  AppDataTable, AppColumn,
  AppDialog, AppPopover, AppToast,
  AppAvatar, AppBadge, AppChip, AppTag,
  AppSkeleton, AppProgressBar, AppProgressSpinner,
  AppMessage, AppBreadcrumb,
} from '@/components/index'

const toast = useToast()

// Dark mode
const toggleDark = () => document.documentElement.classList.toggle('dark')

// Button state
const toggleVal = ref(false)
const selectVal = ref('Day')

// Form state
const textVal = ref('')
const numVal = ref(null)
const textareaVal = ref('')
const checkVal = ref(false)
const switchVal = ref(false)
const ratingVal = ref(3)
const sliderVal = ref(40)
const knobVal = ref(60)
const otpVal = ref('')
const passVal = ref('')
const dateVal = ref(null)
const autoVal = ref('')
const autoSuggestions = ref<string[]>([])
const autoSearch = (event: { query: string }) => {
  autoSuggestions.value = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']
    .filter(f => f.toLowerCase().startsWith(event.query.toLowerCase()))
}

const cities = [
  { name: 'New York' },
  { name: 'London' },
  { name: 'Tokyo' },
  { name: 'Sydney' },
]
const selectCity = ref(null)
const multiVal = ref([])

// Progress
const progressVal = ref(65)

// Table
const tableData = [
  { name: 'Alice Johnson', role: 'Engineer', status: 'Active' },
  { name: 'Bob Smith', role: 'Designer', status: 'Active' },
  { name: 'Carol White', role: 'Manager', status: 'Inactive' },
  { name: 'Dan Brown', role: 'Engineer', status: 'Active' },
  { name: 'Eve Davis', role: 'QA', status: 'Inactive' },
  { name: 'Frank Wilson', role: 'Engineer', status: 'Active' },
]

// Overlay
const dialogVisible = ref(false)
const popoverRef = ref()
const showToast = () => toast.add({ severity: 'success', summary: 'Toast', detail: 'Message shown!', life: 3000 })

// Breadcrumb
const breadcrumbHome = { icon: 'pi pi-home', route: '/' }
const breadcrumbItems = [
  { label: 'Components' },
  { label: 'Button' },
]
</script>
