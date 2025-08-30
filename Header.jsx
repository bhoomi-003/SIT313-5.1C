import './Header.css';

function Header(props) {
    return (
    <div className='head'>
        <h3>{props.h3}</h3>
        <h1>{props.h1}</h1>
    </div>
    )
}

export default Header;