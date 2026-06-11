import { createContext, useContext, useEffect, useState } from "react";

const PostContext = createContext();

export const PostProvider = ({children}) =>{
    const [post , setPost] = useState([]);
    const [loading , setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            setTimeout(async () => {
                try {
                    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
                    const data = await response.json();
                    setPost(data);
                } catch (error) {
                    console.error(error);
                } finally {
                    setLoading(false);
                }
            }, 5000);
        };
        fetchPosts();
    }, []);

    return(
        <PostContext.Provider value={{
            posts: post,
            loading,
            removePost : (id) => {
                setPost(post.filter((p) => p.id !== id));
            }
        }}>
            {children}
        </PostContext.Provider>
    )
    
}

export const usePosts = () => useContext(PostContext)

    
