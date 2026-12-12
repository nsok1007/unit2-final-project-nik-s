const ReusableFormInput = ({type, name, value, onChange, placeholder, pattern, title}) => {
    return (
        <div>
            <input 
                type={type}
                name = {name}
                value = {value}
                onChange = {onChange} // enable live typing progress
                placeholder = {placeholder}
                required pattern = {pattern}
                title = {title}
            /> 
        </div>
    )
}

export default ReusableFormInput;