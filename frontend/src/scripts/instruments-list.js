import { pencil,eraser,eyedropper,pencilRect,pencilStrokeRect } from "./instruments"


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
    },
    {
        text:"Зафарбований квадрат",
        click:setInstrument=>()=>setInstrument(()=>pencilRect)
    },
    {
        text:"не зафарбований квадрат",
        click:setInstrument=>()=>setInstrument(()=>pencilStrokeRect)
    }
]

export {instrumentsList}