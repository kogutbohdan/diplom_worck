import { Canvas } from "@react-three/fiber"
import {useMemo,useState,useEffect,useRef} from "react"
import { OrbitControls, Grid } from '@react-three/drei'
import { buildVoxelGeometryGreedy } from '@voxel-tool/mesh'
import * as THREE from "three"

function VoxelModel({color,setColor,instrument,isDrawing,setIsDrawing}) {
    const [draw,setDraw]=useState({
        voxels:[
            { x: 0, y: 0, z: 0, i:0 }, 
        ],
        start:[],
        newVoxels:[],
        palette:[
            color
        ]
    })

    useEffect(()=>{
        setDraw(prev=>{
            return {
                ...prev,
                palette:[...prev.palette,color]
            }
        })
    },[color])
    const [geometry,newGeometry] = useMemo(() => {
        const geo = buildVoxelGeometryGreedy(draw.voxels,draw.palette)
        const newGeo = buildVoxelGeometryGreedy(draw.newVoxels,draw.palette)
        return [geo,newGeo]
    }, [draw.voxels,draw.palette,draw.newVoxels])

    return (
        <>
            <mesh geometry={geometry} {...instrument({isDrawing,setDraw,setIsDrawing,draw,setColor})}>
                <meshStandardMaterial vertexColors side={THREE.DoubleSide}/>
            </mesh>
            <mesh geometry={newGeometry}>
                 <meshStandardMaterial vertexColors side={THREE.DoubleSide}/>
            </mesh>
        </>
    )
}

export default function Canvas3D({color,setColor,instrument}) {
    const [isDrawing,setIsDrawing]=useState(false)
    console.log(isDrawing)
    return (
        <div style={{ width: "100vw", height: "100vh" }}>
            <Canvas camera={{ position: [3, 3, 5], fov: 50 }}>
                <color attach="background" args={['#111111']} />
                <ambientLight intensity={0.5} />
                <directionalLight
                    position={[5, 10, 7]}
                    intensity={2}
                /> 
                <directionalLight
                    position={[-5, 3, -5]}
                    intensity={0.5}
                />
                <VoxelModel color={color} instrument={instrument} isDrawing={isDrawing} setIsDrawing={setIsDrawing} setColor={setColor}/>
                <Grid
                    args={[20, 20]}
                    cellSize={1}
                    cellThickness={0.5}
                    cellColor="gray"
                    sectionSize={5}
                    sectionThickness={1}
                    sectionColor="white"
                    fadeDistance={30}
                    infiniteGrid
                />
                <OrbitControls enabled={!isDrawing}/>
            </Canvas>
        </div>
    )
}