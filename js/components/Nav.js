import NavList from "./NavList.js"


function Nav() {
 let element = document.createElement("nav")
 element.append(NavList())
 return element
}

export default Nav