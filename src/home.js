function createHomePage(){
    const content=document.getElementById('content');
    const title=document.createElement('h1');
    title.textContent='Bella Vista';
    content.appendChild(title);
    const tagline=document.createElement('p');
    tagline.classList.add('tagline');
    tagline.textContent='Authentic Italian flavors in the heart of the city';
    content.appendChild(tagline);
    const description=document.createElement('p');
    description.classList.add('description');
    description.textContent='Experience the warmth of Italy with our handcrafted pasta, wood-fired pizzas, and family recipes passed down through generations. Fresh ingredients, traditional techniques, and a cozy atmosphere make every meal unforgettable.';
    content.appendChild(description);
}

export default createHomePage;