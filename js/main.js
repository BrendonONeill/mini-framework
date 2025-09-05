export let vDom = []
import App from './App.js'
import {addVDom, Render} from './render/render.js' 
// [parent,name,element,classes,id,innerHTML,components]

//main
addVDom(["","nav","nav",[],"","","",[]])
addVDom(["","hero","div",["hero"],"","","",[]])
addVDom(["","pTag","p",[],"test-p","","testing the p tag",[]])
addVDom(["","grid","div",["grid"],"","","",[]])
addVDom(["","input","input",["input"],"","testing","",[]])
addVDom(["","footer","footer",[],"","","",[]])

//sub
addVDom(["nav","navList","ul",["nav-ul"],"","","",[]])
addVDom(["navList","navLink1","li",["home-li"],"","","",[]])
addVDom(["hero","heroH1","h1",["new-h1"],"","",`Hi Tom`,[]])
addVDom(["grid","cell1","div",["cell1"],"","","",[]])
addVDom(["grid","cell2","div",["cell2"],"","","",[]])
addVDom(["grid","cell3","div",["cell3"],"","","",[]])

App()