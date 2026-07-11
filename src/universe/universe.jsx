import Scene from "./Scene";

function Universe({ journeyStarted }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
      }}
    >
      <Scene journeyStarted={journeyStarted} />
    </div>
  );
}

export default Universe;