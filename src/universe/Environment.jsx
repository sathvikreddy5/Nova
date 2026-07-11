function Environment() {
  return (
    <>
      <color attach="background" args={["#020617"]} />
      <fog attach="fog" args={["#020617", 80, 220]} />
    </>
  );
}

export default Environment;