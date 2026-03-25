import React from 'react'
import Header from './Header'

const PaymentFailure = () => {
  return (
    <>
    <Header/>
    <div className='mx-40 my-20'>
      <div className='flex justify-center items-center flex-col'>
        <h3 className='text-3xl  font-bold '>Sorry, Something Went wrong !</h3>
        <h4 className='text-2xl text-red-500 mt-4 font-bold'>Payment Failed</h4>
        <img src="https://theheartmart.com/customer_portal/payment-failure-gif.gif" alt="Failure gif" className='w-sm'/>
      </div>
    </div>
    </>
  )
}

export default PaymentFailure