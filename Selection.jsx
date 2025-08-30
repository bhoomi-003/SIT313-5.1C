import { useState } from 'react';
import RadioButtons from './RadioButtons';
import'./Selection.css';

function Selection({onPostTypeChange}) {
    const [selectedPostType, setSelectedPostType] = useState('');

    const handleChange = (value) => {
        setSelectedPostType(value);
        onPostTypeChange(value);
    }

    return (
        <div className="selection">
            <p><b>Select Post Type: </b></p>

            <RadioButtons 
            value="question" 
            title="Question" 
            name="postType"
            selectedValue={selectedPostType}
            onChange={handleChange}></RadioButtons>

            <RadioButtons 
            value="article" 
            title="Article" 
            name="postType"
            selectedValue={selectedPostType}
            onChange={handleChange}></RadioButtons>
        </div>
    )
}

export default Selection;