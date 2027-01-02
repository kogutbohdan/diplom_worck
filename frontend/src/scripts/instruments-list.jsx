import { pencil,eraser,eyedropper,pencilRect,pencilStrokeRect,pencil3D,eraser3D,brush3D, eyedropper3D, roller3D,rollerEraser3D } from "./instruments"
import {Pencil,Eraser,Pipette,Square, Brush,PaintRoller} from "lucide-react"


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

const instrumentsList3D=[
    {
        text:<Pencil/>,
        instrument:pencil3D,
        click:setInstrument=>()=>setInstrument(()=>pencil3D)
    },
    {
        text:<Eraser/>,
        instrument:eraser3D,
        click:setInstrument=>()=>setInstrument(()=>eraser3D)
    },
    {
        text:<Brush/>,
        instrument: brush3D,
        click:setInstrument=>()=>setInstrument(()=>brush3D)
    },
    {
        text:<Pipette/>,
        instrument:eyedropper3D,
        click:setInstrument=>()=>setInstrument(()=>eyedropper3D)
    },
    {
        text:<PaintRoller/>,
        instrument:roller3D,
        click:setInstrument=>()=>setInstrument(()=>roller3D)
    },
    {
        text:<div className="tool-icon">
            <PaintRoller size={24} />
            <Eraser size={15} className="eraser-mark" />
        </div>,
        instrument:rollerEraser3D,
        click:setInstrument=>()=>setInstrument(()=>rollerEraser3D)
    },
]

export {instrumentsList,instrumentsList3D}