function createContact(){
    const content=document.getElementById('content');
    const contact=document.createElement('div');
    contact.classList.add('contact');
    contact.textContent='Contact Us';
    content.appendChild(contact);
    const address=document.createElement('p');
    address.classList.add('address');
    address.textContent='XYZ Colony, ABC City';
    contact.appendChild(address);
    const telephone=document.createElement('p');
    telephone.classList.add('telephone');
    telephone.textContent='555-555-5555 or 555-555-5556';
    contact.appendChild(telephone);
    const mail=document.createElement('p');
    mail.classList.add('mail');
    mail.textContent='totallyRealEmail@notFake.com';
    contact.appendChild(mail);
}

export default createContact;