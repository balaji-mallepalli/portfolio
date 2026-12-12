'use client';

/**
 * The ground under the parked car. The road itself is the background photo, so this plane is
 * invisible and only draws the car's shadow.
 */
export function Track() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow name="ground-plane">
      <planeGeometry args={[200, 200]} />
      <shadowMaterial transparent opacity={0.45} />
    </mesh>
  );
}
