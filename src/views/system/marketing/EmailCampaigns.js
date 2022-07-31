// import { useState, Fragment } from "react"
// import { isObjEmpty } from "@utils"
// import Avatar from "@components/avatar"
import comingSoonImg from "@src/assets/images/pages/coming-soon.svg"
// import { Form, Label, Input, Button, Row, Col, FormGroup } from "reactstrap"

const EmailCampaigns = (/*{ data }*/) => {
    // const [twitter, setTwitter] = useState(data.socialLinks.twitter ? data.socialLinks.twitter : "")
    // const [facebook, setFacebook] = useState(data.socialLinks.facebook ? data.socialLinks.facebook : "")
    // const [google, setGoogle] = useState(data.socialLinks.google ? data.socialLinks.google : "")
    // const [linkedIn, setLinkedIn] = useState(data.socialLinks.linkedIn ? data.socialLinks.linkedIn : "")
    // const [instagram, setInstagram] = useState(data.socialLinks.instagram ? data.socialLinks.instagram : "")
    // const [quora, setQuora] = useState(data.socialLinks.quora ? data.socialLinks.quora : "")

    // const renderTwitterConnection = () => {
    //     if (!isObjEmpty(data.connections.twitter)) {
    //         return (
    //             <Fragment>
    //                 <Avatar className="mb-1" img={data.connections.twitter.profileImg} imgHeight="40" imgWidth="40" />
    //                 <p className="mb-0">@{data.connections.twitter.id}</p>
    //                 <a href="/" onClick={(e) => e.preventDefault()}>
    //                     Disconnect
    //                 </a>
    //             </Fragment>
    //         )
    //     } else {
    //         return (
    //             <Button.Ripple color="primary" outline>
    //                 Connect
    //             </Button.Ripple>
    //         )
    //     }
    // }

    // const renderFacebookConnection = () => {
    //     if (!isObjEmpty(data.connections.facebook)) {
    //         return (
    //             <Fragment>
    //                 <Avatar className="mb-1" img={data.connections.facebook.profileImg} imgHeight="40" imgWidth="40" />
    //                 <p className="mb-0">@{data.connections.facebook.id}</p>
    //                 <a href="/" onClick={(e) => e.preventDefault()}>
    //                     Disconnect
    //                 </a>
    //             </Fragment>
    //         )
    //     } else {
    //         return (
    //             <Button.Ripple color="primary" outline>
    //                 Connect
    //             </Button.Ripple>
    //         )
    //     }
    // }

    // const renderGoogleConnection = () => {
    //     if (!isObjEmpty(data.connections.google)) {
    //         return (
    //             <Fragment>
    //                 <Avatar className="mb-1" img={data.connections.google.profileImg} imgHeight="40" imgWidth="40" />
    //                 <p className="mb-0">@{data.connections.google.id}</p>
    //                 <a href="/" onClick={(e) => e.preventDefault()}>
    //                     Disconnect
    //                 </a>
    //             </Fragment>
    //         )
    //     } else {
    //         return (
    //             <Button.Ripple color="primary" outline>
    //                 Connect
    //             </Button.Ripple>
    //         )
    //     }
    // }

    // const renderGithubConnection = () => {
    //     if (!isObjEmpty(data.connections.github)) {
    //         return (
    //             <Fragment>
    //                 <Avatar className="mb-1" img={data.connections.github.profileImg} imgHeight="40" imgWidth="40" />
    //                 <p className="mb-0">@{data.connections.github.id}</p>
    //                 <a href="/" onClick={(e) => e.preventDefault()}>
    //                     Disconnect
    //                 </a>
    //             </Fragment>
    //         )
    //     } else {
    //         return (
    //             <Button.Ripple color="primary" outline>
    //                 Connect
    //             </Button.Ripple>
    //         )
    //     }
    // }

    return (
        <div className="misc-wrapper">
            <div className="misc-inner p-2 p-sm-3">
                <div className="w-100 text-center">
                    <h2 className="mb-1">We are launching soon 🚀</h2>
                    <p className="mb-3">We're creating something awesome. Please subscribe to get notified when it's ready!</p>
                    <img className="img-fluid" src={comingSoonImg} alt="Coming soon page" />
                </div>
            </div>
        </div>
    )
}

export default EmailCampaigns
