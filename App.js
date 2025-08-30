import './App.css';
import Header from './Header';
import Selection from './Selection';
import Question from './Question';
import Article from './Article';
import { useState } from 'react';

function App() {
  const [selectedPostType, setSelectedPostType] = useState('');

  return (
    <div className="App">
      <Header h3="What is on your mind today?" h1="New Post"></Header>
      <Selection onPostTypeChange={setSelectedPostType}></Selection>
      <Header h1="What do you want to ask or share?" h3=""></Header>

      {selectedPostType === 'question' && <Question/>}  {/* if selectedPostType is 'question', render Question component*/ }
      {selectedPostType === 'article' && <Article/>}    {/* if selectedPostType is 'article', render Article component*/ }
    </div>
  );
}

export default App;
