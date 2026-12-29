import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import revelar from './directives/revelar'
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
    faMessage,
    faArrowRight,
    faTruckArrowRight,
    faClockRotateLeft,
    faChevronRight,
    faClock,
    faCube,
    faHeart,
    faHeadset,
    faTruck,
    faChevronDown,
    faPalette,
    faBoxArchive,
    faHouse,
} from '@fortawesome/free-solid-svg-icons'

import {
    faCircleCheck,
} from '@fortawesome/free-regular-svg-icons'

import {
    faInstagram,
    faFacebook,
    faTiktok,
    faWhatsapp,
} from '@fortawesome/free-brands-svg-icons'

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
    faMessage,
    faArrowRight,
    faTruckArrowRight,
    faClockRotateLeft,
    faChevronRight,
    faClock,
    faCube,
    faHeart,
    faHeadset,
    faTruck,
    faInstagram,
    faFacebook,
    faTiktok,
    faWhatsapp,
    faChevronDown,
    faPalette,
    faBoxArchive,
    faHouse,
)

const app = createApp(App)

app.use(router)
app.component('font-awesome-icon', FontAwesomeIcon)
app.directive('revelar', revelar)
app.mount('#app')