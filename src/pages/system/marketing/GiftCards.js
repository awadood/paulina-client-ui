import { useState, Fragment } from "react"
import { isObjEmpty } from "@utils"
import Avatar from "@components/avatar"
import { Link, User } from "react-feather"
import { Button, Col, Form, Input, Label, Row } from "reactstrap"
import comingSoonImg from "@src/assets/images/pages/coming-soon.svg"

const GiftCards = () => {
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

export default GiftCards
