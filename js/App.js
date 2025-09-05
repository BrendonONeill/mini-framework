import Footer from "./components/footer.js"
import Hero from "./components/Hero.js"
import Nav from "./components/Nav.js"
import Main from "./components/Main.js"


function App() {
    let body = document.body
    body.append(Nav(),Hero(),Main(),Footer())
}

export default App