import './Title.css';

function Title(props) {
    return (
        <div className='title'>
            <p><b>{props.title}</b></p>
            <input type="text" name="title" placeholder={props.placeholder} style={{
                width: "98%", height: "30px"
            }}></input>
        </div>
    )
}

export default Title;