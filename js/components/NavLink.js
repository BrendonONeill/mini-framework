function NavLink(text, link) {
    let element = document.createElement("li")
    element.innerHTML = `<a href="${link}">${text}</a>`
    element.classList.add("nav-link") 
    return element
}

export default NavLink