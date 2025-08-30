import './Description.css';

function Description(props) {
  return (
    <div className="style">
        <p className='align'><b>{props.heading}</b></p>
        <textarea placeholder={props.placeholder} style={{
            width: "100%", height: "100px"
        }}></textarea>
    </div>
  );
}

export default Description;