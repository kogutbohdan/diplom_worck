import { pencil,eraser,eyedropper,pencilRect,pencilStrokeRect } from "./instruments"
import {Pencil,Eraser,Pipette,Square} from "lucide-react"


const instrumentsList=[
    {
        text:<Pencil/>,
        instrument:pencil,
        click:setInstrument=>()=>setInstrument(()=>pencil)
    },
    {
        text:<Eraser/>,
        instrument:eraser,
        click:setInstrument=>()=>setInstrument(()=>eraser)
    },
    {
        text:<Pipette/>,
        instrument:eyedropper,
        click:setInstrument=>()=>setInstrument(()=>eyedropper)
    },
    {
        text:<Square fill="currentColor" />,
        instrument:pencilRect,
        click:setInstrument=>()=>setInstrument(()=>pencilRect)
    },
    {
        text:<Square/>,
        instrument:pencilStrokeRect,
        click:setInstrument=>()=>setInstrument(()=>pencilStrokeRect)
    }
]

export {instrumentsList}