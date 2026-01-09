import React, { useMemo } from 'react'
import { useGLTF, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import texture from "./textures/goodwell_uv.png"

export function Keyboard(props) {
  const { nodes, materials } = useGLTF('/models/keyboard.gltf')
  const texturekb = useTexture(texture)

  useMemo(() => {
    texturekb.flipY = false
    texturekb.colorSpace = THREE.SRGBColorSpace
  }, [texturekb])

  const customMaterial = <meshStandardMaterial map={texturekb} />

  return (
    <group {...props} dispose={null}>
      {/* 1. CHASIS SUPERIOR (TOP CASE) */}
      <mesh 
        geometry={nodes.Top_Case.geometry} 
        position={[-0.022, -0.014, -0.057]}
      >
        {customMaterial}
      </mesh>

      {/* 2. BASE TRASERA (CORREGIDA) 
          La agrupamos con sus pies para que mantengan la posición del modelo original
      */}
      <group position={[-0.022, -0.014, -0.057]}>
        <mesh geometry={nodes.Cube005.geometry}>
          {customMaterial} 
        </mesh>
        <mesh geometry={nodes.Cube005_1.geometry} material={materials.Feet} />
      </group>

      {/* 3. COMPONENTES INTERNOS */}
      <mesh geometry={nodes.Plate.geometry} material={materials.PC} position={[-0.022, -0.006, -0.057]} />
      <mesh geometry={nodes.PCB.geometry} material={materials.PCB_Black} position={[-0.022, -0.009, -0.057]} />
      <mesh geometry={nodes.Knob.geometry} material={materials.Knob} position={[0.121, 0.004, -0.106]} />
      <mesh geometry={nodes.Weight.geometry} material={materials.Weight} position={[-0.022, -0.014, -0.057]} />
      <mesh geometry={nodes.Screen.geometry} material={materials.Screen} position={[0.092, 0.001, -0.106]} />

      {/* 4. TECLAS (KEYCAPS) 
          Mapeamos solo las teclas para aplicarles la textura
      */}
      {Object.keys(nodes).map((key) => {
        if (key.startsWith('K_')) {
          return (
            <mesh
              key={key}
              geometry={nodes[key].geometry}
              position={nodes[key].position}
            >
              {customMaterial}
            </mesh>
          )
        }
        return null
      })}

      {/* 5. SWITCHES Y ESTABILIZADORES (POSICIÓN CORREGIDA) */}
      <group position={[-0.165, 0.007, -0.106]}>
        <instancedMesh args={[nodes.Switch_Heavy002.geometry, materials.Switch_Bottom_Housing, 80]} instanceMatrix={nodes.Switch_Heavy002.instanceMatrix} />
        <instancedMesh args={[nodes.Switch_Heavy002_1.geometry, materials.Gold, 80]} instanceMatrix={nodes.Switch_Heavy002_1.instanceMatrix} />
        <instancedMesh args={[nodes.Switch_Heavy002_2.geometry, materials.Stem, 80]} instanceMatrix={nodes.Switch_Heavy002_2.instanceMatrix} />
        <instancedMesh args={[nodes.Switch_Heavy002_3.geometry, materials.Switch_Top_Housing, 80]} instanceMatrix={nodes.Switch_Heavy002_3.instanceMatrix} />
      </group>

      <mesh geometry={nodes['625u_Wire001'].geometry} material={materials.Gold} position={[-0.043, -0.001, -0.014]} rotation={[Math.PI, 0, Math.PI]} />
      <instancedMesh args={[nodes['2U_Wires'].geometry, materials.Gold, 3]} instanceMatrix={nodes['2U_Wires'].instanceMatrix} position={[0.092, 0.009, -0.086]} />
      <instancedMesh args={[nodes.Stab_Housing_Instances.geometry, materials.Stem, 8]} instanceMatrix={nodes.Stab_Housing_Instances.instanceMatrix} position={[0.08, -0.004, -0.085]} />
    </group>
  )
}

useGLTF.preload('/models/keyboard.gltf')