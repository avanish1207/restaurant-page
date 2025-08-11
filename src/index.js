import './styles.css';
import createHomePage from './home';
import createMenu from './menu';
import createContact from './contact';

document.addEventListener('DOMContentLoaded', ()=> {
    createHomePage();
    createMenu();
    createContact();
});