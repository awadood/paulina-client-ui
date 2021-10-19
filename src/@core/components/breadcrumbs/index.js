// ** React Imports
import { Link } from "react-router-dom"

// ** Third Party Components
import Proptypes from "prop-types"
import { Grid, CheckSquare, MessageSquare, Mail, Calendar } from "react-feather"
import { Breadcrumb, BreadcrumbItem, UncontrolledButtonDropdown, DropdownMenu, DropdownItem, DropdownToggle } from "reactstrap"

const BreadCrumbs = (props) => {
    // ** Props
    const {
        breadCrumbTitle,
        breadCrumbParentTitle,
        breadCrumbParentLink,
        breadCrumbParent2Title,
        breadCrumbParent2Link,
        breadCrumbParent3Title,
        breadCrumbParent3Link,
        breadCrumbActive
    } = props

    return (
        <div className="content-header row">
            <div className="content-header-left col-md-9 col-12 mb-2">
                <div className="row breadcrumbs-top">
                    <div className="col-12">
                        {breadCrumbTitle ? <h2 className="content-header-title float-left mb-0">{breadCrumbTitle}</h2> : ""}
                        <div className="breadcrumb-wrapper vs-breadcrumbs d-sm-block d-none col-12">
                            <Breadcrumb>
                                {breadCrumbParentTitle ? (
                                    <BreadcrumbItem tag="li" className="text-primary">
                                        {breadCrumbParentLink ? (
                                            <Link to={breadCrumbParentLink}>{breadCrumbParentTitle}</Link>
                                        ) : (
                                            breadCrumbParentTitle
                                        )}
                                    </BreadcrumbItem>
                                ) : (
                                    ""
                                )}
                                {breadCrumbParent2Title ? (
                                    <BreadcrumbItem tag="li" className="text-primary">
                                        {breadCrumbParent2Link ? (
                                            <Link to={breadCrumbParent2Link}>{breadCrumbParent2Title}</Link>
                                        ) : (
                                            breadCrumbParent2Title
                                        )}
                                    </BreadcrumbItem>
                                ) : (
                                    ""
                                )}
                                {breadCrumbParent3Title ? (
                                    <BreadcrumbItem tag="li" className="text-primary">
                                        {breadCrumbParent3Link ? (
                                            <Link to={breadCrumbParent3Link}>{breadCrumbParent3Title}</Link>
                                        ) : (
                                            breadCrumbParent3Title
                                        )}
                                    </BreadcrumbItem>
                                ) : (
                                    ""
                                )}
                                <BreadcrumbItem tag="li" active>
                                    {breadCrumbActive}
                                </BreadcrumbItem>
                            </Breadcrumb>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default BreadCrumbs

// ** PropTypes
BreadCrumbs.propTypes = {
    breadCrumbTitle: Proptypes.string.isRequired,
    breadCrumbActive: Proptypes.string.isRequired
}
