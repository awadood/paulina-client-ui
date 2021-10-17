// ** theme config for log
import themeConfig from "@configs/themeConfig"

const Footer = () => {
    return (
        <p className="clearfix mb-0">
            <span className="float-md-right d-block d-md-inline-block mt-25">
                <img src={themeConfig.app.appLogoImage} alt="logo" height="14" className="mr-1" />
                COPYRIGHT © {new Date().getFullYear()} <span className="d-none d-sm-inline-block">, All rights Reserved</span>
            </span>
        </p>
    )
}

export default Footer
