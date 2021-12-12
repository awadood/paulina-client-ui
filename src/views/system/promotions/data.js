// ** Third Party Components
import { Eye, RotateCw, StopCircle, X } from "react-feather"
import { Badge, UncontrolledTooltip } from "reactstrap"
import { Link } from "react-router-dom"

export const status = {
    Scheduled: "light-warning",
    Ongoing: "light-info",
    Completed: "light-success",
    Canceled: "light-danger"
}

export const columns = [
    {
        maxWidth: "50px",
        cell: (row) => <span className="d-block font-weight-bold">{row.serial}</span>
    },
    {
        name: "Description",
        selector: "description",
        sortable: true,
        minWidth: "400px",
        cell: (row) => <span>{row.description}</span>
    },
    {
        name: "Start",
        selector: "from",
        sortable: true,
        minWidth: "150px"
    },
    {
        name: "End",
        selector: "to",
        sortable: true,
        minWidth: "150px"
    },

    {
        name: "Times Used",
        selector: "times_used",
        sortable: true,
        minWidth: "50px"
    },
    {
        name: "Status",
        selector: "status",
        sortable: true,
        minWidth: "150px",
        cell: (row) => {
            return (
                <Badge color={status[row.status]} pill>
                    {row.status}
                </Badge>
            )
        }
    },
    {
        name: "Actions",
        allowOverflow: true,
        cell: (row) => {
            return (
                <div className="column-action d-flex align-items-center">
                    <Link to={`/system/promotions/${row.id}`} id={`sp_view_${row.id}`}>
                        <Eye size={17} className="" />
                    </Link>
                    <Link to={`/system/promotions/${row.id}`} id={`sp_renew_${row.id}`}>
                        <RotateCw size={17} className="ml-1" />
                    </Link>
                    <Link to={`/system/promotions/${row.id}`} id={`sp_stop_${row.id}`}>
                        <StopCircle size={17} className="ml-1" />
                    </Link>
                    <UncontrolledTooltip placement="top" target={`sp_view_${row.id}`}>
                        View Promotion
                    </UncontrolledTooltip>
                    <UncontrolledTooltip placement="top" target={`sp_renew_${row.id}`}>
                        Renew Promotion
                    </UncontrolledTooltip>
                    <UncontrolledTooltip placement="top" target={`sp_stop_${row.id}`}>
                        Stop Promotion
                    </UncontrolledTooltip>
                </div>
            )
        }
    }
]

export const data = [
    {
        responsive_id: "",
        id: 1,
        serial: 1,
        description: "Nuclear Power Engineer Power Engineer Power Engineer Power Engineer Power Engineer Power Engineer Power Engineer",
        from: "09/23/2016",
        to: "09/23/2016",
        times_used: "09",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 2,
        serial: 2,
        description: "VP Quality Control",
        from: "05/20/2018",
        to: "05/20/2018",
        times_used: "05",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 3,
        serial: 3,
        description: "Operator",
        from: "03/24/2018",
        to: "03/24/2018",
        times_used: "03",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 4,
        serial: 4,
        description: "Cost Accountant",
        from: "12/03/2017",
        to: "12/03/2017",
        times_used: "12",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 5,
        serial: 5,
        description: "Senior Cost Accountant",
        from: "08/25/2017",
        to: "08/25/2017",
        times_used: "08",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 6,
        serial: 6,
        description: "Geologist",
        from: "06/01/2017",
        to: "06/01/2017",
        times_used: "06",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 7,
        serial: 7,
        description: "Environmental Specialist",
        from: "10/15/2017",
        to: "10/15/2017",
        times_used: "10",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 8,
        serial: 8,
        description: "Senior Sales Associate",
        from: "11/05/2016",
        to: "11/05/2016",
        times_used: "11",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 9,
        serial: 9,
        description: "Safety Technician",
        from: "12/29/2018",
        to: "12/29/2018",
        times_used: "12",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 10,
        serial: 10,
        description: "Junior Executive",
        from: "04/19/2019",
        to: "04/19/2019",
        times_used: "04",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 11,
        serial: 11,
        description: "Sales Representative",
        from: "06/12/2018",
        to: "06/12/2018",
        times_used: "06",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 12,
        serial: 12,
        description: "Senior Sales Associate",
        from: "12/09/2017",
        to: "12/09/2017",
        times_used: "12",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 13,
        serial: 13,
        description: "Staff Accountant",
        from: "01/21/2016",
        to: "01/21/2016",
        times_used: "01",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 14,
        serial: 14,
        description: "Associate Professor",
        from: "02/01/2016",
        to: "02/01/2016",
        times_used: "02",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 15,
        serial: 15,
        description: "Administrative Assistant",
        from: "04/25/2018",
        to: "04/25/2018",
        times_used: "04",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 16,
        serial: 16,
        description: "General Manager",
        from: "12/23/2017",
        to: "12/23/2017",
        times_used: "12",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 17,
        serial: 17,
        description: "Environmental Tech",
        from: "07/11/2018",
        to: "07/11/2018",
        times_used: "07",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 18,
        serial: 18,
        description: "Web Designer",
        from: "05/25/2019",
        to: "05/25/2019",
        times_used: "05",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 19,
        serial: 19,
        description: "Administrative Assistant",
        from: "04/04/2019",
        to: "04/04/2019",
        times_used: "04",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 20,
        serial: 20,
        description: "Actuary",
        from: "08/03/2017",
        to: "08/03/2017",
        times_used: "08",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 21,
        serial: 21,
        description: "Software Engineer",
        from: "03/16/2019",
        to: "03/16/2019",
        times_used: "03",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 22,
        serial: 22,
        description: "Analog Circuit Design manager",
        from: "07/08/2017",
        to: "07/08/2017",
        times_used: "07",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 23,
        serial: 23,
        description: "Assistant Media Planner",
        from: "12/23/2017",
        to: "12/23/2017",
        times_used: "12",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 24,
        serial: 24,
        description: "Graphic Designer",
        from: "05/26/2016",
        to: "05/26/2016",
        times_used: "05",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 25,
        serial: 25,
        description: "Accountant",
        from: "07/31/2019",
        to: "07/31/2019",
        times_used: "07",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 26,
        serial: 26,
        description: "Senior Sales Associate",
        from: "04/10/2016",
        to: "04/10/2016",
        times_used: "04",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 27,
        serial: 27,
        description: "Civil Engineer",
        from: "09/29/2018",
        to: "09/29/2018",
        times_used: "09",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 28,
        serial: 28,
        description: "Chief Design Engineer",
        from: "07/09/2018",
        to: "07/09/2018",
        times_used: "07",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 29,
        serial: 29,
        description: "Tax Accountant",
        from: "07/17/2016",
        to: "07/17/2016",
        times_used: "07",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 30,
        serial: 30,
        description: "Biostatistician",
        from: "08/28/2018",
        to: "08/28/2018",
        times_used: "08",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 31,
        serial: 31,
        description: "Senior Editor",
        from: "09/03/2016",
        to: "09/03/2016",
        times_used: "09",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 32,
        serial: 32,
        description: "Safety Technician",
        from: "06/02/2016",
        to: "06/02/2016",
        times_used: "06",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 33,
        serial: 33,
        description: "Environmental Specialist",
        from: "09/30/2016",
        to: "09/30/2016",
        times_used: "09",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 34,
        serial: 34,
        description: "Analyst Programmer",
        from: "04/07/2016",
        to: "04/07/2016",
        times_used: "04",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 35,
        serial: 35,
        description: "Financial Advisor",
        from: "09/11/2019",
        to: "09/11/2019",
        times_used: "09",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 36,
        serial: 36,
        description: "Payment Adjustment Coordinator",
        from: "03/05/2019",
        to: "03/05/2019",
        times_used: "03",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 37,
        serial: 37,
        description: "Environmental Specialist",
        from: "11/10/2018",
        to: "11/10/2018",
        times_used: "11",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 38,
        serial: 38,
        description: "Administrative Assistant",
        from: "11/04/2016",
        to: "11/04/2016",
        times_used: "11",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 39,
        serial: 39,
        description: "VP Quality Control",
        from: "07/18/2016",
        to: "07/18/2016",
        times_used: "07",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 40,
        serial: 40,
        description: "Project Manager",
        from: "11/04/2018",
        to: "11/04/2018",
        times_used: "11",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 41,
        serial: 41,
        description: "Technical Writer",
        from: "03/02/2016",
        to: "03/02/2016",
        times_used: "03",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 42,
        serial: 42,
        description: "Biostatistician",
        from: "12/10/2018",
        to: "12/10/2018",
        times_used: "12",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 43,
        serial: 43,
        description: "Environmental Tech",
        from: "01/23/2019",
        to: "01/23/2019",
        times_used: "01",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 44,
        serial: 44,
        description: "Human Resources Manager",
        from: "09/07/2016",
        to: "09/07/2016",
        times_used: "09",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 45,
        serial: 45,
        description: "Operator",
        from: "07/23/2018",
        to: "07/23/2018",
        times_used: "07",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 46,
        serial: 46,
        description: "Recruiting Manager",
        from: "02/10/2018",
        to: "02/10/2018",
        times_used: "02",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 47,
        serial: 47,
        description: "Cost Accountant",
        from: "11/23/2016",
        to: "11/23/2016",
        times_used: "11",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 48,
        serial: 48,
        description: "Registered Nurse",
        from: "04/19/2018",
        to: "04/19/2018",
        times_used: "04",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 49,
        serial: 49,
        description: "VP Accounting",
        from: "03/18/2017",
        to: "03/18/2017",
        times_used: "03",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 50,
        serial: 50,
        description: "Research Assistant",
        from: "05/13/2019",
        to: "05/13/2019",
        times_used: "05",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 51,
        serial: 51,
        description: "Graphic Designer",
        from: "04/23/2019",
        to: "04/23/2019",
        times_used: "04",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 52,
        serial: 52,
        description: "VP Quality Control",
        from: "04/19/2016",
        to: "04/19/2016",
        times_used: "04",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 53,
        serial: 53,
        description: "Safety Technician",
        from: "10/06/2018",
        to: "10/06/2018",
        times_used: "10",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 54,
        serial: 54,
        description: "Compensation Analyst",
        from: "06/15/2017",
        to: "06/15/2017",
        times_used: "06",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 55,
        serial: 55,
        description: "Quality Engineer",
        from: "09/26/2018",
        to: "09/26/2018",
        times_used: "09",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 56,
        serial: 56,
        description: "Cost Accountant",
        from: "01/03/2016",
        to: "01/03/2016",
        times_used: "01",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 57,
        serial: 57,
        description: "Human Resources Manager",
        from: "02/04/2018",
        to: "02/04/2018",
        times_used: "02",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 58,
        serial: 58,
        description: "Systems Administrator",
        from: "04/22/2016",
        to: "04/22/2016",
        times_used: "04",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 59,
        serial: 59,
        description: "Geologist",
        from: "04/08/2019",
        to: "04/08/2019",
        times_used: "04",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 60,
        serial: 60,
        description: "Desktop Support Technician",
        from: "08/13/2019",
        to: "08/13/2019",
        times_used: "08",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 61,
        serial: 61,
        description: "Mechanical Systems Engineer",
        from: "11/06/2017",
        to: "11/06/2017",
        times_used: "11",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 62,
        serial: 62,
        description: "Junior Executive",
        from: "08/05/2017",
        to: "08/05/2017",
        times_used: "08",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 63,
        serial: 63,
        description: "Food Chemist",
        from: "09/12/2019",
        to: "09/12/2019",
        times_used: "09",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 64,
        serial: 64,
        description: "Staff Accountant",
        from: "08/25/2017",
        to: "08/25/2017",
        times_used: "08",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 65,
        serial: 65,
        description: "Health Coach",
        from: "05/24/2018",
        to: "05/24/2018",
        times_used: "05",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 66,
        serial: 66,
        description: "Geologist",
        from: "02/27/2019",
        to: "02/27/2019",
        times_used: "02",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 67,
        serial: 67,
        description: "VP Sales",
        from: "09/23/2017",
        to: "09/23/2017",
        times_used: "09",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 68,
        serial: 68,
        description: "Payment Adjustment Coordinator",
        from: "11/01/2016",
        to: "11/01/2016",
        times_used: "11",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 69,
        serial: 69,
        description: "Physical Therapy Assistant",
        from: "07/15/2018",
        to: "07/15/2018",
        times_used: "07",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 70,
        serial: 70,
        description: "Chemical Engineer",
        from: "05/22/2016",
        to: "05/22/2016",
        times_used: "05",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 71,
        serial: 71,
        description: "Human Resources Manager",
        from: "01/27/2019",
        to: "01/27/2019",
        times_used: "01",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 72,
        serial: 72,
        description: "Geological Engineer",
        from: "01/17/2019",
        to: "01/17/2019",
        times_used: "01",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 73,
        serial: 73,
        description: "VP Sales",
        from: "11/17/2017",
        to: "11/17/2017",
        times_used: "11",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 74,
        serial: 74,
        description: "Senior Quality Engineer",
        from: "09/26/2016",
        to: "09/26/2016",
        times_used: "09",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 75,
        serial: 75,
        description: "Web Designer",
        from: "05/21/2016",
        to: "05/21/2016",
        times_used: "05",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 76,
        serial: 76,
        description: "Structural Analysis Engineer",
        from: "09/30/2016",
        to: "09/30/2016",
        times_used: "09",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 77,
        serial: 77,
        description: "Analyst Programmer",
        from: "09/27/2016",
        to: "09/27/2016",
        times_used: "09",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 78,
        serial: 78,
        description: "Financial Advisor",
        from: "03/28/2016",
        to: "03/28/2016",
        times_used: "03",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 79,
        serial: 79,
        description: "Sales Associate",
        from: "04/13/2017",
        to: "04/13/2017",
        times_used: "04",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 80,
        serial: 80,
        description: "Legal Assistant",
        from: "05/28/2018",
        to: "05/28/2018",
        times_used: "05",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 81,
        serial: 81,
        description: "Web Designer",
        from: "08/07/2018",
        to: "08/07/2018",
        times_used: "08",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 82,
        serial: 82,
        description: "Technical Writer",
        from: "02/11/2018",
        to: "02/11/2018",
        times_used: "02",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 83,
        serial: 83,
        description: "Research Associate",
        from: "05/13/2018",
        to: "05/13/2018",
        times_used: "05",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 84,
        serial: 84,
        description: "Analyst Programmer",
        from: "11/11/2018",
        to: "11/11/2018",
        times_used: "11",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 85,
        serial: 85,
        description: "Registered Nurse",
        from: "03/28/2016",
        to: "03/28/2016",
        times_used: "03",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 86,
        serial: 86,
        description: "Programmer",
        from: "04/25/2016",
        to: "04/25/2016",
        times_used: "04",
        status: "Canceled"
    },
    {
        responsive_id: "",
        id: 87,
        serial: 87,
        description: "Computer Systems Analyst",
        from: "06/18/2018",
        to: "06/18/2018",
        times_used: "06",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 88,
        serial: 88,
        description: "Staff Accountant",
        from: "01/17/2016",
        to: "01/17/2016",
        times_used: "01",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 89,
        serial: 89,
        description: "Food Chemist",
        from: "10/08/2018",
        to: "10/08/2018",
        times_used: "10",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 90,
        serial: 90,
        description: "Recruiter",
        from: "03/15/2017",
        to: "03/15/2017",
        times_used: "03",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 91,
        serial: 91,
        description: "Senior Cost Accountant",
        from: "02/06/2017",
        to: "02/06/2017",
        times_used: "02",
        status: "Scheduled"
    },
    {
        responsive_id: "",
        id: 92,
        serial: 92,
        description: "Recruiter",
        from: "02/13/2017",
        to: "02/13/2017",
        times_used: "02",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 93,
        serial: 93,
        description: "Social Worker",
        from: "07/29/2019",
        to: "07/29/2019",
        times_used: "07",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 94,
        serial: 94,
        description: "Software Consultant",
        from: "07/04/2019",
        to: "07/04/2019",
        times_used: "07",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 95,
        serial: 95,
        description: "Human Resources Assistant",
        from: "09/27/2018",
        to: "09/27/2018",
        times_used: "09",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 96,
        serial: 96,
        description: "Tax Accountant",
        from: "04/16/2017",
        to: "04/16/2017",
        times_used: "04",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 97,
        serial: 97,
        description: "Quality Control Specialist",
        from: "05/20/2018",
        to: "05/20/2018",
        times_used: "05",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 98,
        serial: 98,
        description: "Paralegal",
        from: "04/09/2019",
        to: "04/09/2019",
        times_used: "04",
        status: "Ongoing"
    },
    {
        responsive_id: "",
        id: 99,
        serial: 99,
        description: "Cost Accountant",
        from: "01/26/2017",
        to: "01/26/2017",
        times_used: "01",
        status: "Completed"
    },
    {
        responsive_id: "",
        id: 100,
        serial: 100,
        description: "Software Test Engineer",
        from: "04/15/2017",
        to: "04/15/2017",
        times_used: "04",
        status: "Ongoing"
    }
]
