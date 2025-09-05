import NavLink from "./NavLink.js"

function NavList() {
 
    let links = [NavLink("Home","https://github.com/BrendonONeill"),NavLink("Help",""),NavLink("Link","")]
    let element = document.createElement("ul")
    element.classList.add("nav-list")
    element.append(...links)
    return element
}

export default NavList