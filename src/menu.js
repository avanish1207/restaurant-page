function createMenu() {
    const content=document.getElementById('content');
    const setMenu=document.createElement('div');
    setMenu.classList.add('menu');
    setMenu.textContent='Menu';
    content.appendChild(setMenu);
    const appetizerMenu=document.createElement('div');
    appetizerMenu.classList.add('appetizer');
    setMenu.appendChild(appetizerMenu);
    const appetizer=document.createElement('ul');
    // appetizer.classList.add('appetizer');
    const appetizerItems=document.createElement('li');
    appetizerItems.textContent='Appetizers';
    appetizerMenu.appendChild(appetizer);
    appetizer.appendChild(appetizerItems);
    const appetizers=['Bruschetta', 'Antipasto Platter', 'Stuffed Mushrooms', 'Calamari Fritti'];
    appetizers.forEach(app=>{
        const item=document.createElement('li');
        item.classList.add('menu-item');
        item.textContent=app;
        appetizer.appendChild(item);
    });
    const pastaMenu=document.createElement('div');
    pastaMenu.classList.add('pasta');
    setMenu.appendChild(pastaMenu);
    const pasta=document.createElement('ul');
    const pastaItems=document.createElement('li');
    pastaItems.textContent='Pasta';
    pastaMenu.appendChild(pasta);
    pasta.appendChild(pastaItems);
    const pastas=['Spaghetti Carbonara', 'Fettuccine Alfredo', 'Aglio Olio', 'Lasagna'];
    pastas.forEach(pas=>{
        const item=document.createElement('li');
        item.classList.add('menu-item');
        item.textContent=pas;
        pasta.appendChild(item);
    });
    const pizzaMenu=document.createElement('div');
    pizzaMenu.classList.add('pizza');
    setMenu.appendChild(pizzaMenu);
    const pizza=document.createElement('ul');
    const pizzaItems=document.createElement('li');
    pizzaItems.textContent='Pizza';
    pizzaMenu.appendChild(pizza);
    pizza.appendChild(pizzaItems);
    const pizzas=['Margherita', 'Burrata Cheese', 'Vera Napolitano'];
    pizzas.forEach(piz=>{
        const item=document.createElement('li');
        item.classList.add('menu-item');
        item.textContent=piz;
        pizza.appendChild(item);
    });
    const mainCourseMenu=document.createElement('div');
    mainCourseMenu.classList.add('main-course');
    setMenu.appendChild(mainCourseMenu);
    const mainCourse=document.createElement('ul');
    const mainCourseItems=document.createElement('li');
    mainCourseItems.textContent='Main Course';
    mainCourseMenu.appendChild(mainCourse);
    mainCourse.appendChild(mainCourseItems);
    const mainCourses=['Chicken Vesuvio', 'Porchetta', 'Braciole'];
    mainCourses.forEach(piz=>{
        const item=document.createElement('li');
        item.classList.add('menu-item');
        item.textContent=piz;
        mainCourse.appendChild(item);
    });
    const dessertMenu=document.createElement('div');
    dessertMenu.classList.add('dessert');
    setMenu.appendChild(dessertMenu);
    const dessert=document.createElement('ul');
    const dessertItems=document.createElement('li');
    dessertItems.textContent='Dessert';
    dessertMenu.appendChild(dessert);
    dessert.appendChild(dessertItems);
    const desserts=['Biscotti', 'Cannoli', 'Pandoro'];
    desserts.forEach(piz=>{
        const item=document.createElement('li');
        item.classList.add('menu-item');
        item.textContent=piz;
        dessert.appendChild(item);
    });
}

export default createMenu;