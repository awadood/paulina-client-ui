import React from 'react'
import { Fragment } from "react";
import { Coffee } from 'react-feather';
import Avatar from '@components/avatar'

export const ToastContent = ({ name, role, color }) => (
  <Fragment>
    <div className='toastify-header'>
      <div className='title-wrapper'>
        <Avatar size='sm' color={color || 'success'} icon={<Coffee size={12} />} />
        <h6 className='toast-title font-weight-bold'>Welcome, {name}</h6>
      </div>
    </div>
    <div className='toastify-body'>
      <span>You have successfully logged in as an {role} user to Vuexy. Now you can start to explore. Enjoy!</span>
    </div>
  </Fragment>
)

export const ToastContentError = ({ color, text, title }) => (
  <Fragment>
    <div className='toastify-header'>
      <div className='title-wrapper'>
        <Avatar size='sm' color={color || 'danger'} icon={<Coffee size={12} />} />
        <h6 className='toast-title font-weight-bold'>{ title || 'Error'}</h6>
      </div>
    </div>
    <div className='toastify-body'>
      <span>{text}</span>
    </div>
  </Fragment>
)