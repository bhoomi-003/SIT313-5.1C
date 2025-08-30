import Title from './Title.jsx'
import Tags from './Tags.jsx';
import Description from './Description.jsx';
import Button from './Button.jsx';

function Question() {
    return (
        <div>
            <Title title="Title" placeholder="Start your question with how, what, why, etc."></Title>
            <Description heading="Describe your Problem" placeholder="Include all the information someone would need to answer your question"></Description>
            <Tags rows={1} placeholder="Please add up to 3 tags to describe what your question is about e.g., Java"></Tags>
            <Button button="Post"></Button>
        </div>
    )
}

export default Question;