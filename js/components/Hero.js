import HeroH1 from "./HeroH1.js"

function Hero(text = 'empty') {
  let element = document.createElement("div")
  element.append(HeroH1(text))
  return element
}

export default Hero