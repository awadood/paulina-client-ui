import { Card, CardHeader, CardTitle, CardBody, CardText, Media } from "reactstrap"

const Absentees = ({ colors, trackBgColor }) => {
    const statesArr = [
        {
            avatar: require("@src/assets/images/avatars/avatar-blank.png").default,
            title: "Google Chrome",
            value: "54.4%",
            chart: {
                type: "radialBar",
                series: [54.4],
                height: 30,
                width: 30,
                options: {
                    grid: {
                        show: false,
                        padding: {
                            left: -15,
                            right: -15,
                            top: -12,
                            bottom: -15
                        }
                    },
                    colors: [colors.primary.main],
                    plotOptions: {
                        radialBar: {
                            hollow: {
                                size: "22%"
                            },
                            track: {
                                background: trackBgColor
                            },
                            dataLabels: {
                                showOn: "always",
                                name: {
                                    show: false
                                },
                                value: {
                                    show: false
                                }
                            }
                        }
                    },
                    stroke: {
                        lineCap: "round"
                    }
                }
            }
        },
        {
            avatar: require("@src/assets/images/avatars/avatar-blank.png").default,
            title: "Mozila Firefox",
            value: "6.1%",
            chart: {
                type: "radialBar",
                series: [6.1],
                height: 30,
                width: 30,
                options: {
                    grid: {
                        show: false,
                        padding: {
                            left: -15,
                            right: -15,
                            top: -12,
                            bottom: -15
                        }
                    },
                    colors: [colors.warning.main],
                    plotOptions: {
                        radialBar: {
                            hollow: {
                                size: "22%"
                            },
                            track: {
                                background: trackBgColor
                            },
                            dataLabels: {
                                showOn: "always",
                                name: {
                                    show: false
                                },
                                value: {
                                    show: false
                                }
                            }
                        }
                    },
                    stroke: {
                        lineCap: "round"
                    }
                }
            }
        },
        {
            avatar: require("@src/assets/images/avatars/avatar-blank.png").default,
            title: "Apple Safari",
            value: "14.6%",
            chart: {
                type: "radialBar",
                series: [14.6],
                height: 30,
                width: 30,
                options: {
                    grid: {
                        show: false,
                        padding: {
                            left: -15,
                            right: -15,
                            top: -12,
                            bottom: -15
                        }
                    },
                    colors: [colors.secondary.main],
                    plotOptions: {
                        radialBar: {
                            hollow: {
                                size: "22%"
                            },
                            track: {
                                background: trackBgColor
                            },
                            dataLabels: {
                                showOn: "always",
                                name: {
                                    show: false
                                },
                                value: {
                                    show: false
                                }
                            }
                        }
                    },
                    stroke: {
                        lineCap: "round"
                    }
                }
            }
        },
        {
            avatar: require("@src/assets/images/avatars/avatar-blank.png").default,
            title: "Internet Explorer",
            value: "4.2%",
            chart: {
                type: "radialBar",
                series: [4.2],
                height: 30,
                width: 30,
                options: {
                    grid: {
                        show: false,
                        padding: {
                            left: -15,
                            right: -15,
                            top: -12,
                            bottom: -15
                        }
                    },
                    colors: [colors.info.main],
                    plotOptions: {
                        radialBar: {
                            hollow: {
                                size: "22%"
                            },
                            track: {
                                background: trackBgColor
                            },
                            dataLabels: {
                                showOn: "always",
                                name: {
                                    show: false
                                },
                                value: {
                                    show: false
                                }
                            }
                        }
                    },
                    stroke: {
                        lineCap: "round"
                    }
                }
            }
        },
        {
            avatar: require("@src/assets/images/avatars/avatar-blank.png").default,
            title: "Opera Mini",
            value: "8.4%",
            chart: {
                type: "radialBar",
                series: [8.4],
                height: 30,
                width: 30,
                options: {
                    grid: {
                        show: false,
                        padding: {
                            left: -15,
                            right: -15,
                            top: -12,
                            bottom: -15
                        }
                    },
                    colors: [colors.danger.main],
                    plotOptions: {
                        radialBar: {
                            hollow: {
                                size: "22%"
                            },
                            track: {
                                background: trackBgColor
                            },
                            dataLabels: {
                                showOn: "always",
                                name: {
                                    show: false
                                },
                                value: {
                                    show: false
                                }
                            }
                        }
                    },
                    stroke: {
                        lineCap: "round"
                    }
                }
            }
        }
    ]

    const renderStates = () => {
        return statesArr.map((state) => {
            return (
                <div key={state.title} className="browser-states">
                    <Media>
                        <img className="rounded mr-1" src={state.avatar} height="30" alt={state.title} />
                        <h6 className="align-self-center mb-0">{state.title}</h6>
                    </Media>
                    <div className="d-flex align-items-center">
                        <div className="font-weight-bold text-body-heading mr-1">{state.value}</div>
                    </div>
                </div>
            )
        })
    }

    return (
        <Card className="card-browser-states">
            <CardHeader>
                <div>
                    <CardTitle tag="h4">Absentees</CardTitle>
                    <CardText className="font-small-2">Workers not available today</CardText>
                </div>
            </CardHeader>
            <CardBody>{renderStates()}</CardBody>
        </Card>
    )
}

export default Absentees
