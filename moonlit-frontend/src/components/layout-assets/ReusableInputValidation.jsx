export default function ReusableInputValidation({inputErrorFound, inputErrorMessage}) {
    return (
        <div>
            {inputErrorFound}
            <p>{inputErrorMessage}</p>
        </div>
    )
}