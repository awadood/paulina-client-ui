import moment from "moment"

const events = [
    {
        id: 1,
        appointment_id: 1,
        customer_name: "Laila",
        start_time: moment().toDate(),
        end_time: moment().add(25, "minutes").toDate(),
        employee_id: 1
    },
    {
        id: 11,
        appointment_id: 2,
        customer_name: "Sidra",
        start_time: moment().toDate(),
        end_time: moment().add(45, "minutes").toDate(),
        employee_id: 2
    },
    {
        id: 111,
        appointment_id: 1,
        customer_name: "Laila",
        start_time: moment().add(25, "minutes").toDate(),
        end_time: moment().add(40, "minutes").toDate(),
        employee_id: 3
    },
    {
        id: 1111,
        appointment_id: 1,
        customer_name: "Aleesha",
        start_time: moment().toDate(),
        end_time: moment().add(15, "minutes").toDate(),
        employee_id: 5
    }
]
export default events
