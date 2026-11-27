
import { Canvas } from "@react-three/fiber";
import { Float, Stars, Sparkles } from "@react-three/drei";

function EnergySphere() {
  return (
    <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh position={[1.8, 0, 0]}>
        <icosahedronGeometry args={[1.15, 4]} />
        <meshStandardMaterial
          color="#6254ff"
          emissive="#3520aa"
          emissiveIntensity={1.5}
          roughness={0.25}
          metalness={0.8}
          wireframe
        />
      </mesh>

      <mesh position={[1.8, 0, 0]}>
        <sphereGeometry args={[0.85, 32, 32]} />
        <meshBasicMaterial
          color="#477dff"
          transparent
          opacity={0.08}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 2, 4]} intensity={15} color="#7562ff" />
      <pointLight position={[-4, -2, 2]} intensity={8} color="#299cff" />

      <Stars
        radius={70}
        depth={45}
        count={1200}
        factor={3}
        saturation={0.5}
        fade
        speed={0.5}
      />

      <Sparkles
        count={100}
        scale={12}
        size={2}
        speed={0.35}
        color="#a99aff"
      />

      <EnergySphere />
    </>
  );
}

export default function Atmosphere() {
  return (
    <div className="atmosphere">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
