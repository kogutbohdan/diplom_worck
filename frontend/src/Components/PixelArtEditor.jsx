import Instruments from './Instruments'
import Canvas from './Canvas'
import handleZoom from '../scripts/handleZoom'
import {useState,useEffect} from "react"
import { pencil } from '../scripts/instruments'
import '../styles/PixelArtEditor.css'

export default function PixelArtEditor() {
  const [zoom,setZoom]=useState(1)
  const [color,setColor]=useState(`rgba(0,0,0,1)`)
  const [instrument,setInstrument]=useState(()=>pencil)
  const [image,setImage]=useState([])

  console.log(image)

  useEffect(()=>{
    const callback=handleZoom(setZoom)
    window.addEventListener("keydown",callback)
    return ()=>{
        window.removeEventListener("keydown",callback)
    }
  },[])

  return (
    <div className='conteiner-pixel-art'>
      <Instruments color={color} setColor={setColor} setInstrument={setInstrument}/>
      <Canvas zoom={zoom} color={color} instrument={instrument} image={image} setColor={setColor} setImage={setImage}/>
    </div>
  )
}

