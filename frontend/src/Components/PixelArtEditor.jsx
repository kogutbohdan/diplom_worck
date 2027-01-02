import Instruments from './Instruments'
import Canvas from './Canvas'
import {handleZoom,stateControl} from '../scripts/keyboard-action'
import {useState,useEffect,useRef} from "react"
import { pencil } from '../scripts/instruments'
import { instrumentsList } from "../scripts/instruments-list"
import '../styles/PixelArtEditor.css'
import { ColorFormat } from '../scripts/color-format'

export default function PixelArtEditor() {
  const canvasRef=useRef(null)
  const [zoom,setZoom]=useState(1)
  const [color,setColor]=useState(new ColorFormat({r:0,g:0,b:0,a:1}))
  const [instrument,setInstrument]=useState(()=>pencil)
  const [previous,setPrevious]=useState([new ImageData(500,500)])
  const [next,setNext]=useState([])

  console.log("prev:",previous)
  console.log("next:",next)

  useEffect(()=>{
    const callback=handleZoom(setZoom)
    const callback2=stateControl(canvasRef.current,setPrevious,setNext)
    
    window.addEventListener("keydown",callback)
    window.addEventListener("keydown",callback2)
    return ()=>{
        window.removeEventListener("keydown",callback)
        window.removeEventListener("keydown",callback2)
    }
  },[])

  return (
    <div className='conteiner-pixel-art'>
      <Instruments instrumentsList={instrumentsList} color={color} setColor={setColor} setInstrument={setInstrument} instrument={instrument}/>
      <Canvas ref={canvasRef} zoom={zoom} color={color} instrument={instrument} previous={previous} setColor={setColor} setNext={setNext} setPrevious={setPrevious}/>
    </div>
  )
}

