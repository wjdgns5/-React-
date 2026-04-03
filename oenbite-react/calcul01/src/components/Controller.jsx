const Controller = ({ onClickButton }) => {
  const onclick = (e) => {
    const value = Number(e.target.value);
    onClickButton(value);
  };

  return (
    <div>
      <button value={-100} onClick={onclick}>
        -100
      </button>

      <button value={-10} onClick={onclick}>
        -10
      </button>

      <button value={-1} onClick={onclick}>
        -1
      </button>

      <button value={1} onClick={onclick}>
        1
      </button>

      <button value={10} onClick={onclick}>
        10
      </button>

      <button value={100} onClick={onclick}>
        100
      </button>
    </div>
  );
};

export default Controller;
