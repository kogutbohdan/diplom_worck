import Button from "./Button"
import {RgbaStringColorPicker} from "react-colorful"
import "../styles/Instruments.css"
import { useState } from "react"

export default function Instruments({instrumentsList,color,setColor,setInstrument,instrument}) {
  const [isOpen,setIsOpen]=useState(false)
  return (
    <div className='instruments'>
        {instrumentsList.map((elem,i)=>{
          return <Button onClick={elem.click(setInstrument)} key={i} className={elem.instrument===instrument?"selected-instrument":""}>{elem.text}</Button>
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
