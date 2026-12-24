import Button from "./Button"
import {RgbaStringColorPicker} from "react-colorful"
import "../styles/Instruments.css"
import { useState } from "react"
import { instrumentsList } from "../scripts/instruments-list"

export default function Instruments({color,setColor,setInstrument}) {
  const [isOpen,setIsOpen]=useState(false)
  return (
    <div className='instruments'>
        {instrumentsList.map(elem=>{
          return <Button onClick={elem.click(setInstrument)} key={elem.text}>{elem.text}</Button>
        })}
        <Button onClick={e=>setIsOpen(!isOpen)} className="color-changer-button" style={{
          background:color
        }}></Button>
        {isOpen && <div className="color-picker-conteiner">
            <RgbaStringColorPicker
                color={color}
                onChange={setColor}
            />
        </div>}
    </div>
  )
}
