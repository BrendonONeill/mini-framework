import Card from "./Cards.js"

function Main() {
    
    fetching('https://pokeapi.co/api/v2/pokemon?limit=151').then((data) => {
    let pokemon = data
    let pokemonCards = []
    let element = document.createElement("main")
    for (let i = 0; i < pokemon.length; i++) {
        pokemonCards.push(Card(pokemon[i].name))
    }
    //element.classList.add("nav-list")
    element.append(...pokemonCards)
    return element
    })
}




async function fetching(link)
{
    let res = await fetch(link)
    let data = await res.json()
    return data.results 
}

export default Main


