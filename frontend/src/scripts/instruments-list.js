import { drawRect,clearRect } from "./draw"
import { pencil,eraser,eyedropper } from "./instruments"


const instrumentsList=[
    {
        text:"Олівець",
        click:setInstrument=>()=>setInstrument(()=>pencil)
    },
    {
        text:"Стерачка",
        click:setInstrument=>()=>setInstrument(()=>eraser)
    },
    {
        text:"Піпетка",
        click:setInstrument=>()=>setInstrument(()=>eyedropper)
    }
]

export {instrumentsList}