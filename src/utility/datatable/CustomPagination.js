// ** React Imports
import ReactPaginate from "react-paginate"

const CustomPagination = ({ currentPage, setCurrentPage, pageCount, recordCount }) => {
    const handlePagination = (page) => {
        setCurrentPage(page.selected)
    }

    return (
        <div className="d-flex align-items-center justify-content-between" md="12" sm="12">
            <div>
                <ul class="pagination react-paginate pagination-md mt-1 pl-1">
                    <li class="page-item">
                        <span class="page-link text-dark">Total Records</span>
                    </li>
                    <li class="page-item text-dark font-weight-bold">
                        <span class="page-link text-dark">{recordCount}</span>
                    </li>
                </ul>
            </div>
            <div>
                <ReactPaginate
                    previousLabel=""
                    nextLabel=""
                    forcePage={currentPage}
                    onPageChange={(page) => handlePagination(page)}
                    pageCount={pageCount}
                    breakLabel="..."
                    pageRangeDisplayed={2}
                    marginPagesDisplayed={2}
                    activeClassName="active"
                    pageClassName="page-item"
                    breakClassName="page-item"
                    breakLinkClassName="page-link"
                    nextLinkClassName="page-link"
                    nextClassName="page-item next"
                    previousClassName="page-item prev"
                    previousLinkClassName="page-link"
                    pageLinkClassName="page-link"
                    breakClassName="page-item"
                    breakLinkClassName="page-link"
                    containerClassName="pagination react-paginate pagination-md justify-content-end pr-1 mt-1"
                />
            </div>
        </div>
    )
}
export default CustomPagination
