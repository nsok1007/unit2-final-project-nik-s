const ReusableButton = ({type="button",onClick,text,style}) => {
    return (
        <button className="button"
        type={type}
        onClick={onClick}
        style={style}>
        {text}
      </button>
    );
}

export default ReusableButton;