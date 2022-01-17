import { FormattedMessage } from "react-intl"
import themeConfig from "@configs/themeConfig"
import { ROUTE_PRIVACY_POLICY, ROUTE_PAULINA } from "@src/router/routes"

const Footer = (props) => {
    return (
        <p className="clearfix mb-0">
            <span className="float-md-left d-none d-md-block">
                <a href={`${ROUTE_PAULINA}${ROUTE_PRIVACY_POLICY}`} target="_blank">
                    <FormattedMessage id="lb_privacy_policy" />
                </a>
            </span>
            <span className="float-md-right d-block d-md-inline-block mt-25">
                <img src={themeConfig.app.appLogoImage} alt="logo" height="18" className="mr-1" />
                COPYRIGHT © {new Date().getFullYear()} <span className="d-none d-sm-inline-block">, All rights Reserved</span>
            </span>
        </p>
    )
}

export default Footer
