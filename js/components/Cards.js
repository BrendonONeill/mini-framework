

function Cards(imgLink) {
  let element = document.createElement("div")
  let cardImg = document.createElement("p")
  cardImg.src = imgLink
  element.append(cardImg) 
  return element
}

export default Cards