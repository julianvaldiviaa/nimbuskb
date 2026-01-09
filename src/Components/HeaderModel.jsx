import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber"; // 👈 Solo useFrame, sin Canvas
import { Environment, Center } from "@react-three/drei";
import { Keyboard } from "./HeaderModel/Keyboard"; // Asegúrate que esta ruta sea correcta
import gsap from "gsap";

const HeaderModel = ({ isMobile }) => {
  const keyboardRef = useRef();

  useEffect(() => {
    if (keyboardRef.current) {
      gsap.from(keyboardRef.current.position, {
        y: 1,
        duration: 1.5,
        ease: "power3.out",
      });
    }
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (keyboardRef.current) {
      keyboardRef.current.position.y = Math.sin(t * 1.2) * 0.2;
      keyboardRef.current.rotation.x = 0.5; 
      keyboardRef.current.rotation.y = -0.2;
    }
  });

  return (
    <>
      <ambientLight intensity={1.5} />
      <pointLight position={[10, 10, 10]} intensity={2} />
      <Environment preset="city" />
      
      <Center>
        <Keyboard
          ref={keyboardRef}
          scale={isMobile ? 25 : 120} 
        />
      </Center>
    </>
  );
};

export default HeaderModel;