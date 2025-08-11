import './styles.css';
import createHomePage from './home';
import createMenu from './menu';
import createContact from './contact';

// document.addEventListener('DOMContentLoaded', ()=> {
//     createHomePage();
//     createMenu();
//     createContact();
// });

const buttons = document.querySelectorAll('nav button');

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const content = document.getElementById('content');
        content.innerHTML = ''; // Clear existing content
        
        if(button.textContent === 'Home') {
            createHomePage();
        } else if(button.textContent === 'Menu') {
            createMenu();
        } else if(button.textContent === 'Contact') {
            createContact();
        }
    });
});