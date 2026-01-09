import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Stage, OrbitControls } from "@react-three/drei";
import Switch from "./Switch";

// 🔑 Mapa de colores optimizado
const SWITCH_COLORS = {
  red: "#E62727",
  blue: "#3b82f6",
  brown: "#8b4513",
  black: "#0E0E0E",
};

const SwitchCard = ({ type, bgColor }) => {
  // 1. Normalizamos el type para evitar errores de mayúsculas o espacios
  const normalizedType = type?.toLowerCase().trim();
  
  // 2. Obtenemos el hexColor. Si no existe el tipo, ponemos un color de prueba (ej. Rosa) 
  // para saber que el problema es el nombre del 'type'
  const hexColor = SWITCH_COLORS[normalizedType] || "#E62727"; 

  return (
    <div
      className="group relative h-[380px] w-full rounded-[40px] overflow-hidden flex items-center justify-center cursor-pointer transition-colors duration-500"
      style={{ backgroundColor: bgColor }}
    >
      {/* Texto de fondo decorativo */}
      <div className="flex flex-col leading-[0.75] select-none pointer-events-none opacity-10 transition-all duration-700 group-hover:opacity-20 -skew-x-12 scale-110 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {Array(5)
          .fill(normalizedType)
          .map((t, i) => (
            <span
              key={i}
              className="text-white text-[10rem] font-[1000] italic tracking-tighter uppercase"
            >
              {t}{t}{t}
            </span>
          ))}
      </div>

      {/* Canvas 3D */}
      <div className="w-full h-full z-10">
        <Canvas
          shadows
          camera={{ position: [3, 2, 3], fov: 20 }} 
          gl={{ antialias: true }}
        >
          <Stage adjustCamera intensity={0.5} environment="city" shadows="contact">
            <group rotation={[0.2, Math.PI / 4, 0]} scale={1.3}> 
              <Switch
                hexColor={hexColor}
              />
            </group>
          </Stage>
          
          <OrbitControls enableZoom={false} makeDefault />
        </Canvas>
      </div>
    </div>
  );
};

export default SwitchCard;