import { Fragment } from "react"
import { Spinner, CardText } from "reactstrap"
import { Trans } from "react-i18next"

export const SmallSpinner = () => <Spinner size="sm" className="me-50" />

export const GrowSpinner = () => <Spinner type="grow" color="primary" />

const CustomSpinner = () => (
    <Fragment>
        <Spinner type="grow" color="primary" size="lg" />
        <CardText className="mb-0 mt-1 text-primary">
            <Trans i18nKey="lb_loading_wait" />
        </CardText>
    </Fragment>
)

export default CustomSpinner
