const ReusableButton = ({type="button",onClick,text,ariaLabel,style,disabled,svg}) => {
    return (
        <button className="button"
        aria-label={ariaLabel}
        type={type}
        onClick={onClick}
        disabled={disabled}
        style={style}>
        {text}
        {svg && <img src={svg} alt="" />}
      </button>
    );
}

export default ReusableButton;