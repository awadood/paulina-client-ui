// ** React Imports
import { Trans } from "react-i18next"

// ** Source Import
import themeConfig from "@configs/themeConfig"
import { ROUTE_PRIVACY_POLICY, ROUTE_PAULINA } from "@src/router/routes/Modules"

const Footer = () => {
    return (
        <p className="clearfix mb-0">
            <span className="float-md-start d-block d-md-inline-block mt-25">
                <Trans i18nKey="lb_copyright" /> {new Date().getFullYear()}{" "}
                <a href={`${ROUTE_PAULINA}`} target="_blank" rel="noopener noreferrer">
                    {themeConfig.app.appName}
                </a>
                <span className="d-none d-sm-inline-block">
                    <Trans i18nKey="lb_rights_reserved" />
                </span>
            </span>
            <span className="float-md-end d-none d-md-block">
                <a href={`${ROUTE_PAULINA}${ROUTE_PRIVACY_POLICY}`} target="_blank" rel="noopener noreferrer">
                    <Trans i18nKey="lb_privacy_policy" />
                </a>
            </span>
        </p>
    )
}

export default Footer
