import { useState } from 'react'
import './App.css'
import Pagination from './components/pagination'
import { usePosts } from './context/postContext'
import PostCard from './components/postCard'

function App() {
  
  const {posts , loading , removePost} = usePosts();

  const[currentPage,setCurrentPage] = useState(1);

  const postPerPgae = 6;

  const totalPages  = Math.ceil(posts.length / postPerPgae)

  const startIndex = (currentPage-1) * postPerPgae;
 
const currentPosts = posts.slice(startIndex, startIndex + postPerPgae);
  
  if(loading){
  return (
   <div className='loader'>
    <h1>Loading...</h1>
    </div>
  );
}
return(
  <div className='container'>
    <h1 className='title'>Posts</h1>

    <div className='card-grid'>
      {currentPosts.map((post) => (
      <PostCard
      key={post.id}
      post={post}
      onDelete={removePost}
      />
      ))}
    </div>
    <Pagination
    currentPage={currentPage}
    totalPages={totalPages}
    setCurrentPage={setCurrentPage}
    />
  </div>
)
}

export default App
