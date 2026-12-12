const ReusableButton = ({type="button",onClick,text,style,disabled}) => {
    return (
        <button className="button"
        type={type}
        onClick={onClick}
        disabled={disabled}
        style={style}>
        {text}
      </button>
    );
}

export default ReusableButton;