import * as THREE from "three";
import React from "react";
import { useGLTF } from "@react-three/drei";
import { GLTF } from "three-stdlib";

type GLTFResult = GLTF & {
  nodes: {
    Single_Switch_Mesh_1: THREE.Mesh;
    Single_Switch_Mesh_2: THREE.Mesh;
    Single_Switch_Mesh_3: THREE.Mesh;
    Single_Switch_Mesh_4: THREE.Mesh;
  };
};

type SwitchProps = React.ComponentProps<"group"> & {
  color?: "red" | "brown" | "blue" | "black"; // Ahora es opcional con el ?
  hexColor: string;
} 

export function Switch({ color, hexColor, ...restProps }: SwitchProps) {
  const { nodes } = useGLTF("/models/switch.gltf") as unknown as GLTFResult;

  return (
    <group {...restProps} dispose={null}>
      <group scale={10} rotation={[Math.PI / 2, 0, 0]}>
        {/* Carcasa */}
        <mesh geometry={nodes.Single_Switch_Mesh_1.geometry}>
          <meshStandardMaterial color="#999999" roughness={0.7} />
        </mesh>

        {/* Contactos */}
        <mesh geometry={nodes.Single_Switch_Mesh_2.geometry}>
          <meshStandardMaterial color="#ffd700" roughness={0.1} metalness={1} />
        </mesh>

        {/* 🔑 AQUÍ ESTABA EL PROBLEMA: El Stem coloreado */}
        <mesh geometry={nodes.Single_Switch_Mesh_3.geometry}>
          <meshStandardMaterial 
            color={new THREE.Color(hexColor)} // Aseguramos que Three entienda el color
            roughness={0.7} 
          />
        </mesh>

        {/* Base */}
        <mesh geometry={nodes.Single_Switch_Mesh_4.geometry}>
          <meshStandardMaterial color="#999999" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}

useGLTF.preload("/models/switch.gltf");
export default Switch;