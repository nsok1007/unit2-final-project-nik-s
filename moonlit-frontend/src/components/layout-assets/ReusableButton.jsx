const ReusableButton = ({type="button",onClick,text,style,disabled, svg}) => {
    return (
        <button className="button"
        type={type}
        onClick={onClick}
        disabled={disabled}
        style={style}>
        {text}
        {svg && <img src={svg} />}
      </button>
    );
}

export default ReusableButton;