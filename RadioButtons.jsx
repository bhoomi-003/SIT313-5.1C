function RadioButtons(props) {
    return <label><input 
    type="radio" 
    name={props.name} 
    value={props.value} 
    checked={props.selectedValue === props.value} 
    onChange={() => props.onChange(props.value)} />{props.title}</label>
}

export default RadioButtons;