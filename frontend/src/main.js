import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
    faEnvelope,
    faLock,
    faEye,
    faEyeSlash,
    faStore,
    faShapes,
    faBookOpen,
    faSliders,
    faCartShopping,
    faTableCellsLarge,
    faMagnifyingGlass,
    faFilter,
    faPen,
    faTrashCan,
    faXmark,
} from '@fortawesome/free-solid-svg-icons'

import {
    faCircleCheck
} from '@fortawesome/free-regular-svg-icons'

library.add(
    faEnvelope,
    faLock,
    faEye,
    faEyeSlash,
    faStore,
    faShapes,
    faBookOpen,
    faSliders,
    faCircleCheck,
    faCartShopping,
    faTableCellsLarge,
    faMagnifyingGlass,
    faFilter,
    faPen,
    faTrashCan,
    faXmark,
)

const app = createApp(App)

app.use(router)
app.component('font-awesome-icon', FontAwesomeIcon)
app.mount('#app')