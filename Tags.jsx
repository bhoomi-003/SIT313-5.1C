import './Description.css';

function Tags(props) {
    return (
        <div className='style'>
            <p className='align'><b>Tags </b></p>
            <textarea rows={props.rows} placeholder={props.placeholder} style={{
                width: "100%", height: "50px"
            }}></textarea>
        </div>
    )
}

export default Tags;