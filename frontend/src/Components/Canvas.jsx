import { useRef,useEffect } from 'react'
import {stateControl} from '../scripts/keyboard-action'

export default function Canvas({ref,zoom,color,instrument,setPrevious,setNext,previous,setColor}) {
  const isDrawing=useRef(false)
  
  return (
    <div className="conteinerEditor">
        <canvas className="canvas" ref={ref} width={500} height={500} style={
            {
                transform:`scale(${zoom})`
            }
        } {...instrument({isDrawing,color,setPrevious,setNext,previous,setColor})}></canvas>
    </div>
  )
}