import Title from './Title.jsx';
import Tags from './Tags.jsx';
import Description from './Description.jsx';
import Button from './Button.jsx';

function Article() {
    return (
        <div>
            <Title title="Title" placeholder="Enter a descriptive title"></Title>
            <Description heading="Abstract" placeholder="Enter a 1-paragraph abstract"></Description>
            <Tags rows={1} placeholder="Please add up to 3 tags to describe what your article is about e.g., Java"></Tags>
            <Button button="Post"></Button>
        </div>
    )
}

export default Article;