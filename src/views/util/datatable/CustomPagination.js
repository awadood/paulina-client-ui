// ** React Imports
import ReactPaginate from "react-paginate"

const CustomPagination = ({ currentPage, setCurrentPage, pageCount, recordCount }) => (
    <div className="d-flex align-items-center justify-content-between ps-1 pe-1" md="12" sm="12">
        <div>
            <ul className="pagination react-paginate pagination-md mt-1 pl-1">
                <li className="page-item">
                    <span className="page-link text-dark">Total Records</span>
                </li>
                <li className="page-item text-dark fw-bolder">
                    <span className="page-link text-dark">{recordCount}</span>
                </li>
            </ul>
        </div>
        <div>
            <ReactPaginate
                previousLabel=""
                nextLabel=""
                forcePage={currentPage}
                onPageChange={(page) => setCurrentPage(page.selected)}
                pageCount={Math.ceil(pageCount)}
                breakLabel="..."
                pageRangeDisplayed={2}
                marginPagesDisplayed={2}
                activeClassName="active"
                pageClassName="page-item"
                breakClassName="page-item"
                breakLinkClassName="page-link"
                nextLinkClassName="page-link"
                nextClassName="page-item next-item"
                previousClassName="page-item prev-item"
                previousLinkClassName="page-link"
                pageLinkClassName="page-link"
                containerClassName="pagination react-paginate pagination-md justify-content-end pr-1 mt-1"
            />
        </div>
    </div>
)
export default CustomPagination
