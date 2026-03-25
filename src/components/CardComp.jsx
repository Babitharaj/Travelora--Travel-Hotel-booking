import React from 'react'

const CardComp = () => {
  return (
      <div className="card" key={i}>
                  <div className="card-top">
                    <img src={eachData?.img} alt="Card Image" />
                  </div>
                  <div className="text-center">
                    <h2>{eachData?.title}</h2>
                    <h3>{eachData?.amount}</h3>
                    <p>{eachData?.description}</p>
                    <Link
                      className="bg-amber-700 rounded-md p-2 my-2"
                      to={"/singleResort"}
                    >
                      View Resort
                    </Link>
                  </div>
                </div>
  )
}

export default CardComp