import React from "react";

const Pagination = ({currentPage , totalPages , setCurrentPage}) => {
    return(
        <div className="pagination">
            <button 
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                >Previous</button>

                {[...Array(totalPages)].map((_,index) => {
                    return(
                        <button
                            key={index}
                            onClick={() => setCurrentPage(index + 1)}
                            className={`page-button ${currentPage === index + 1 ? "active" : ""}`}
                            >{index + 1}</button>
                    )
                })}
            <button 
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                >Next</button>
        </div>
    )
}

export default Pagination