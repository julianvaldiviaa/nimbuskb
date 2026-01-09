import Button from "./Button";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Stage, OrbitControls } from "@react-three/drei";
import Switch from "./Switch.tsx";

import HeaderModel from "./HeaderModel";

const Header = () => {
  return (
    <header className="relative w-full h-screen blue-gradient-bg">
      <h1 className="roboto-flex-for-title font-extrabold uppercase tracking-tighter text-7xl/15 md:text-8xl/20 text-white text-center absolute left-1/2 top-25 -translate-x-1/2 lg:translate-x-0 lg:left-25 z-20">
        built for <br></br> the bold
      </h1>

      <div className="w-full h-full z-10">
        <Canvas
          shadows
          camera={{ position: [3, 2, 3], fov: 20 }}
          gl={{ antialias: true }}
        >
          <Stage
            adjustCamera
            intensity={0.5}
            environment="city"
            shadows="contact"
          >
            <group rotation={[0.2, Math.PI / 4, 0]} scale={1.3}>
              <HeaderModel />
            </group>
          </Stage>

          <OrbitControls enableZoom={false} makeDefault />
        </Canvas>
      </div>

      <div className="headerFeatures absolute lg:top-3/4 lg:left-3/4 left-1/2 top-4/5 -translate-x-1/2 -translate-y-1/2 flex flex-col items-start z-20">
        <h3 className="roboto-flex-for-title font-bold uppercase tracking-tighter text-3xl/10 md:text-5xl lg:whitespace-nowrap text-white p-0 m-0">
          typing reinvented
        </h3>
        <p className="google-sans font-regular text-lg text-white p-0 m-0 grid grid-cols-1 gap-4 my-2">
          Fall in love with the craft thanks to our professional grade keycaps
          and switches.
        </p>
        <Button
          text="buy vapor75 &raquo;"
          bg="bg-blue-600"
          href="/buy"
          hover="hover:bg-blue-800"
          px="px-5"
          py="py-3"
          size="text-lg"
          mx="mx-0"
          my="my-2"
        />
      </div>
    </header>
  );
};

export default Header;
