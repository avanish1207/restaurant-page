import './styles.css';
import createHomePage from './home';
import createMenu from './menu';

document.addEventListener('DOMContentLoaded', ()=> {
    createHomePage();
    createMenu();
});