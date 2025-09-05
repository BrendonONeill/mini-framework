import { vDom } from "../main.js"
let test = {

}
export let prevVDom = []

export const referenceMap = {}
export const values = {}

export function addVDom(element)
{
    if(element[0] == "")
    {
     vDom.push(element)
     test[element[1]] = vDom[vDom.length - 1]
    }
    else
    {
        let ref = test[element[0]]
        ref[7].push(element)
        test[element[1]] = vDom[vDom.length - 1]
    }
}

export function Render(vDomObjs,parent)
{
    
    let frag = []

    for(let i = 0; i < vDomObjs.length; i++)
    {
        let element = document.createElement(vDomObjs[i][1])
        element.classList.add(...vDomObjs[i][2])
        if(vDomObjs[i][3] != "")
        {
            element.id = vDomObjs[i][3]
        }
        element.innerHTML = vDomObjs[i][5]
        element.value = vDomObjs[i][4] != "" ? vDomObjs[i][4] : ""
        if(vDomObjs[i][6].length > 0)
        {
          Render(vDomObjs[i],vDomObjs[i][6])  
        }
        frag.push(element)
    }
    parent.replaceChildren(...frag);
}