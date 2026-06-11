import React from "react";

const PostCard = ({post,onDelete}) => {
    return(
        <div className="card">
            <button className="delete-btn" onClick={() => onDelete(post.id)}>✕</button>
            <h3>{post.title.substring(0, 40)}...</h3>
            <p>{post.body.substring(0, 60)}...</p>
            <p style={{ color: "#999", fontSize: "12px", marginTop: "15px", marginBottom: "15px", fontWeight: "bold" }}>
                Mon, 21 Dec 2020 14:57 GMT
            </p>
            <img 
                src={`https://picsum.photos/300/150?random=${post.id}`} 
                alt="Post thumbnail" 
                style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "5px" }} 
            />
        </div>
    )
}

export default PostCard