import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sparkles } from '@react-three/drei'

function Window({ x, y, z }: { x: number; y: number; z: number }) {
  return <group position={[x, y, z]}>
    <mesh><boxGeometry args={[0.3, 0.5, 0.08]} /><meshStandardMaterial color="#332b3d" /></mesh>
    <mesh position={[0, 0, 0.05]}><boxGeometry args={[0.16, 0.34, 0.02]} /><meshBasicMaterial color="#ffd080" toneMapped={false} /></mesh>
    <mesh position={[0, 0, 0.07]}><boxGeometry args={[0.025, 0.43, 0.02]} /><meshStandardMaterial color="#71504b" /></mesh>
  </group>
}

function Tower({ x, z, h, r, color }: { x: number; z: number; h: number; r: number; color: string }) {
  return <group position={[x, 0, z]}>
    <mesh position={[0, h / 2, 0]} castShadow><cylinderGeometry args={[r * 0.9, r, h, 12]} /><meshStandardMaterial color={color} roughness={0.9} /></mesh>
    <mesh position={[0, h + r * 0.7, 0]} castShadow><coneGeometry args={[r * 1.3, r * 1.5, 12]} /><meshStandardMaterial color="#30283e" roughness={0.78} /></mesh>
    <mesh position={[0, h * 0.5, r * 0.95]}><boxGeometry args={[0.3, 0.5, 0.08]} /><meshBasicMaterial color="#ffd080" toneMapped={false} /></mesh>
    {h > 5 && <mesh position={[0, h * 0.76, r * 0.95]}><boxGeometry args={[0.24, 0.4, 0.08]} /><meshBasicMaterial color="#ffc776" toneMapped={false} /></mesh>}
    <mesh position={[0, h * 0.18, 0]}><cylinderGeometry args={[r * 1.04, r * 1.04, 0.16, 12]} /><meshStandardMaterial color="#9b7462" /></mesh>
  </group>
}

function Castle() {
  return <group position={[1.8, 0, -8]} scale={1.08}>
    <mesh position={[0, 1.2, 0]} castShadow receiveShadow><boxGeometry args={[8.2, 2.6, 3.5]} /><meshStandardMaterial color="#716174" roughness={0.94} /></mesh>
    <mesh position={[-3.2, 2.25, 0]} castShadow><boxGeometry args={[2.1, 4.4, 3.1]} /><meshStandardMaterial color="#68596f" roughness={0.92} /></mesh>
    <mesh position={[3.1, 2.4, 0]} castShadow><boxGeometry args={[2.4, 4.7, 3.2]} /><meshStandardMaterial color="#65566d" roughness={0.92} /></mesh>
    <mesh position={[0, 3.05, -0.2]} castShadow><boxGeometry args={[3.3, 5.7, 2.8]} /><meshStandardMaterial color="#796879" roughness={0.91} /></mesh>
    <mesh position={[0, 6, -0.2]} castShadow><coneGeometry args={[2.1, 2, 9]} /><meshStandardMaterial color="#33293e" roughness={0.77} /></mesh>
    <Tower x={-4.2} z={0.3} h={5.3} r={0.76} color="#6e6074" /><Tower x={4.3} z={0.2} h={6} r={0.8} color="#5b526a" />
    <Tower x={-2.4} z={-0.1} h={7.6} r={0.61} color="#756579" /><Tower x={2.3} z={-0.3} h={8.4} r={0.68} color="#756579" /><Tower x={0} z={-0.5} h={10.3} r={0.56} color="#796b7d" />
    <mesh position={[0, 0.56, 1.8]}><boxGeometry args={[1.1, 1.35, 0.12]} /><meshStandardMaterial color="#392b3c" /></mesh>
    {[-2.5, -1, 1, 2.5].map((x) => <Window key={x} x={x} y={1.65} z={1.81} />)}
    <pointLight position={[0, 2, 2.5]} color="#ffad67" intensity={20} distance={8} />
  </group>
}

function Carriage({ x }: { x: number }) {
  return <group position={[x, 0.8, 3.8]}>
    <mesh castShadow><boxGeometry args={[3, 1.35, 1.4]} /><meshStandardMaterial color="#772f3a" roughness={0.56} metalness={0.16} /></mesh>
    <mesh position={[0, 0.72, 0]}><boxGeometry args={[3.1, 0.12, 1.5]} /><meshStandardMaterial color="#d18d55" metalness={0.25} /></mesh>
    {[-0.9, -0.3, 0.3, 0.9].map((xPos) => <mesh key={xPos} position={[xPos, 0.1, 0.72]}><boxGeometry args={[0.32, 0.48, 0.04]} /><meshBasicMaterial color="#ffc77a" toneMapped={false} /></mesh>)}
    {[-1, 1].map((xPos) => <mesh key={xPos} position={[xPos, -0.72, 0.04]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.32, 0.32, 0.12, 14]} /><meshStandardMaterial color="#292833" /></mesh>)}
  </group>
}

function Express() {
  return <group position={[-1.6, 0, 3.8]} rotation={[0, -0.1, 0]}>
    <mesh position={[-2.2, 0.8, 0]} castShadow><boxGeometry args={[2.2, 1.5, 1.5]} /><meshStandardMaterial color="#71313b" roughness={0.55} metalness={0.18} /></mesh>
    <mesh position={[-3.55, 0.74, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.53, 0.53, 2.3, 18]} /><meshStandardMaterial color="#9c3e3d" roughness={0.5} metalness={0.2} /></mesh>
    <mesh position={[-4.75, 0.74, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.46, 0.46, 0.16, 18]} /><meshStandardMaterial color="#392b35" /></mesh>
    <mesh position={[-3.45, 1.47, 0]}><cylinderGeometry args={[0.15, 0.24, 0.6, 10]} /><meshStandardMaterial color="#2d2936" /></mesh>
    <mesh position={[-4.84, 0.78, 0.04]}><circleGeometry args={[0.2, 24]} /><meshBasicMaterial color="#ffd987" toneMapped={false} /></mesh>
    <pointLight position={[-4.9, 0.8, 0.3]} color="#ffbd69" intensity={5} distance={4} />
    <Carriage x={0.8} /><Carriage x={4} />
  </group>
}

function Foliage({ position, color }: { position: [number, number, number]; color: string }) {
  const clusters: [number, number, number, number][] = [[-0.35, 1.8, 0.06, 0.72], [0.3, 2.0, -0.12, 0.78], [0, 2.45, 0.12, 0.72], [-0.2, 2.72, -0.12, 0.5], [0.4, 1.7, 0.18, 0.46]]
  return <group position={position}>
    <mesh position={[0, 0.9, 0]}><cylinderGeometry args={[0.12, 0.2, 1.8, 8]} /><meshStandardMaterial color="#49363b" /></mesh>
    {clusters.map(([x, y, z, scale], i) => <mesh key={i} position={[x, y, z]} scale={scale} castShadow><dodecahedronGeometry args={[0.7, 1]} /><meshStandardMaterial color={color} roughness={0.95} flatShading /></mesh>)}
  </group>
}

function Grounds() {
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} receiveShadow><planeGeometry args={[80, 80]} /><meshStandardMaterial color="#35434a" roughness={1} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.7, -0.08, -11.2]}><planeGeometry args={[32, 15]} /><meshStandardMaterial color="#28636a" roughness={0.22} metalness={0.18} transparent opacity={0.88} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.8, -0.08, -3.6]}><planeGeometry args={[3.2, 13]} /><meshStandardMaterial color="#9a6854" roughness={0.94} /></mesh>
    <mesh position={[0, 0.06, 3.8]}><boxGeometry args={[19, 0.12, 4.7]} /><meshStandardMaterial color="#423a45" roughness={0.9} /></mesh>
    {[-2.3, 2.3].map((z) => <mesh key={z} position={[-1.5, 0.2, 3.8 + z]}><boxGeometry args={[18, 0.18, 0.16]} /><meshStandardMaterial color="#292a35" metalness={0.5} /></mesh>)}
    {Array.from({ length: 18 }, (_, i) => <mesh key={i} position={[-10 + i * 1.02, 0.12, 3.8]}><boxGeometry args={[0.42, 0.16, 5.3]} /><meshStandardMaterial color="#8b6656" /></mesh>)}
    <Foliage position={[-8.5, 0, -3.3]} color="#a94f47" /><Foliage position={[8.2, 0, -1.8]} color="#c47b47" />
    <Foliage position={[-10.2, 0, 1.2]} color="#7b554f" /><Foliage position={[10.5, 0, 2.3]} color="#a95c43" />
  </>
}

function Scene() {
  return <>
    <fog attach="fog" args={['#55384e', 18, 48]} />
    <ambientLight color="#b4a4c3" intensity={1.35} />
    <directionalLight position={[-8, 12, 7]} color="#ffd3a0" intensity={2.6} castShadow shadow-mapSize={[1024, 1024]} />
    <directionalLight position={[5, 6, -8]} color="#f16b64" intensity={1.8} />
    <Grounds /><Castle /><Express />
    <Sparkles count={42} scale={[20, 8, 18]} size={2} speed={0.14} color="#ffd898" opacity={0.6} position={[0, 3.2, -1]} />
    <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI * 0.32} maxPolarAngle={Math.PI * 0.49} minAzimuthAngle={-0.55} maxAzimuthAngle={0.55} autoRotate autoRotateSpeed={0.18} enableDamping dampingFactor={0.06} />
  </>
}

export default function ArrivalScene() {
  return <div className="arrival-world" aria-hidden="true">
    <Canvas camera={{ position: [0, 6.1, 15.5], fov: 37, near: 0.1, far: 90 }} dpr={[1, 1.6]} shadows gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <Scene />
    </Canvas>
  </div>
}

