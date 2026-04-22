function Loader({ visible }) {
  return (
    <div className={`loader-container${visible ? "" : " hidden"}`} id="loader">
      <div className="loader">
        <div className="box1" />
        <div className="box2" />
        <div className="box3" />
      </div>
    </div>
  );
}

export default Loader;
