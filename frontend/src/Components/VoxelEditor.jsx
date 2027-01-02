import {useState} from 'react'
import Instruments from './Instruments'
import Canvas3D from './Canvas3D'
import  {ColorFormat}  from '../scripts/color-format'
import { instrumentsList3D } from '../scripts/instruments-list'
import { pencil3D } from '../scripts/instruments'

export default function VoxelEditor() {
  const [instrument,setInstrument]=useState(()=>pencil3D)
  const [color,setColor]=useState(new ColorFormat({r:255,g:255,b:255,a:1}))
  return (
    <div className='conteiner-pixel-art'>
        <Instruments instrumentsList={instrumentsList3D} color={color} setColor={setColor} instrument={instrument} setInstrument={setInstrument}/>
        <Canvas3D color={color.getForVoxel()} instrument={instrument} setColor={setColor} />
    </div>
  )
}
