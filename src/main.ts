import { createApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import ToastService from 'primevue/toastservice'
import ConfirmationService from 'primevue/confirmationservice'

import App from './App.vue'
import router from './router'
import './style.css'

// Import PrimeVue components
import Button from 'primevue/button'
import Card from 'primevue/card'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import InputText from 'primevue/inputtext'
import FloatLabel from 'primevue/floatlabel'
import Dialog from 'primevue/dialog'
import Toast from 'primevue/toast'
import Select from 'primevue/select'
import Tag from 'primevue/tag'
import ToggleButton from 'primevue/togglebutton'
import Chart from 'primevue/chart'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: 'html', // Aura supports dark mode by default on html tag
        }
    },
    ripple: true
})
app.use(ToastService)
app.use(ConfirmationService)

// Register PrimeVue components globally with 'pv-' prefix
app.component('pv-button', Button)
app.component('pv-card', Card)
app.component('pv-data-table', DataTable)
app.component('pv-column', Column)
app.component('pv-input-text', InputText)
app.component('pv-float-label', FloatLabel)
app.component('pv-dialog', Dialog)
app.component('pv-toast', Toast)
app.component('pv-select', Select)
app.component('pv-tag', Tag)
app.component('pv-toggle-button', ToggleButton)
app.component('pv-chart', Chart)

app.mount('#app')
