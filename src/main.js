import './styles/style.css'
import { Navbar } from './components/Navbar.js'
import { Hero } from './components/Hero.js'
import { Projects } from './components/Projects.js'
import { Skills } from './components/Skills.js'
import { Contact } from './components/Contact.js'
import { Footer } from './components/Footer.js'

document.querySelector('#app').innerHTML = ` ${Navbar()}

<div class="container">

<div class="blur blur1"></div>
<div class="blur blur2"></div>

${Hero()}

${Projects()}

${Skills()}

${Contact()}

${Footer()}

</div>
`
