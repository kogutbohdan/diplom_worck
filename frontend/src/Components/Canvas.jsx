import { useRef } from 'react'

export default function Canvas({zoom,color,instrument,setImage,image,setColor}) {
  const isDrawing=useRef(false)
  
  return (
    <div className="conteinerEditor">
        <canvas width={500} height={500} style={
            {
                transform:`scale(${zoom})`
            }
        } {...instrument(isDrawing,color,zoom,setImage,image,setColor)}></canvas>
    </div>
  )
}