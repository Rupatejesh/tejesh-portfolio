export default function Atmosphere() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        pointerEvents: "none",
        background:
          "radial-gradient(circle at 50% 20%, rgba(80,100,255,0.15), transparent 60%)",
      }}
    />
  );
}