// ** React Imports
import { forwardRef } from 'react'

// ** React Imports
import Slide from '@mui/material/Slide'

const TransitionUp = forwardRef(function Transition(props, ref) {
    return <Slide direction='up' ref={ref} {...props} />
})

export const TransitionDown = forwardRef(function Transition(props, ref) {
    return <Slide direction='down' ref={ref} {...props} />
})

export const TransitionLeft = forwardRef(function Transition(props, ref) {
    return <Slide direction='left' ref={ref} {...props} />
})

export const TransitionRight = forwardRef(function Transition(props, ref) {
    return <Slide direction='right' ref={ref} {...props} />
})

export default TransitionUp
