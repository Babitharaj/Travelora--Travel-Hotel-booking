import React from "react";

import { Link } from "react-router-dom";

import img1 from "../assets/images/resorts/res11.webp";
import img2 from "../assets/images/resorts/res12.webp";
import img3 from "../assets/images/resorts/res13.webp";

import Header from "../components/Header";
 import resortbg from '../assets/images/our-resorts/bann-01.png'

const data = [
  {
    img:  img1 ,
    title: "Tea Valley",
    amount: 3000,
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem, labore repudiandae. Accusamus, sint accusantium eligendi ipsum beatae fugiat laboriosam dolorem voluptates quae praesentium. Quis laudantium temporibus consequatur accusantium quisquam aliquid!",
  },
  {
    img: img2 ,
    title: "Guesture",
    amount: 5000,
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem, labore repudiandae. Accusamus, sint accusantium eligendi ipsum beatae fugiat laboriosam dolorem voluptates quae praesentium. Quis laudantium temporibus consequatur accusantium quisquam aliquid!",
  },
  {
    img:  img3 ,
    title: "Nature Valley",
    amount: 4300,
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem, labore repudiandae. Accusamus, sint accusantium eligendi ipsum beatae fugiat laboriosam dolorem voluptates quae praesentium. Quis laudantium temporibus consequatur accusantium quisquam aliquid!",
  },
  {
    img:  img1 ,
    title: "Munnar",
    amount: 8000,
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem, labore repudiandae. Accusamus, sint accusantium eligendi ipsum beatae fugiat laboriosam dolorem voluptates quae praesentium. Quis laudantium temporibus consequatur accusantium quisquam aliquid!",
  },
];

// console.log(data)

const Resorts = () => {
  return (
    <>
      <Header />
      <div className="bg-contain bg-center grayscale-50 relative" >
     
          <img className="max-w-full" src={resortbg} alt="" />
           <div className="text-center absolute z-40 inset-y-70 inset-x-20">
            <h2 className="text-white text-2xl font-medium mb-5">Search Your Choices</h2>
          <input
            type="text"
            placeholder="Search By Title"
            className="bg-white outline-0 py-2 px-3 text-gray-600"
          />
          <button className="py-2 px-3 rounded-md text-white bg-cyan-600">
            Search
          </button>
        </div>

      </div>
      {/* {token ? ( */}
      <section>
        <h1 className="text-center text-white text-3xl my-5">Collections</h1>
       

        <div className="grid md:grid-cols-[1fr_4fr] mt-5">
          <div>
            <h2 className="font-bold text-xl">Filters</h2>

            <ul className="list-inside mt-2">
              <li>
                <input type="radio" id="all" name="cat" className="me-2" />
                <label htmlFor="all" className="font-medium">
                  All
                </label>
              </li>

              <li>
                <input type="radio" id="index" name="cat" className="me-2" />
                <label htmlFor="index" className="font-medium">
                  Cat1
                </label>
              </li>
              <li>
                <input type="radio" id="index" name="cat" className="me-2" />
                <label htmlFor="index" className="font-medium">
                  Cat2
                </label>
              </li>
              <li>
                <input type="radio" id="index" name="cat" className="me-2" />
                <label htmlFor="index" className="font-medium">
                  Cat3
                </label>
              </li>
            </ul>
          </div>
          {data?.length > 0 && (
            <div className="grid grid-cols-4 gap-2">
              {data?.map((eachData, i) =>
             
              (
             
                // <CardComp eachData={eachData} index={i} />
                <div className="card" key={i}>
                  <div className="card-top">
                    <img src={eachData?.img} alt="Card Image" />
                  </div>
                  <div className="text-center">
                    <h2>{eachData?.title}</h2>
                    <h3>{eachData?.amount}</h3>
                    <p className="text-sm mb-4">{eachData?.description}</p>
                    <Link
                      className="bg-amber-700 rounded-md p-2 my-2"
                      to={"/singleResort"}
                    >
                      View Resort
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      {/* ) : (
        <div className="text-center mt-5">
          <h1 className="text-red-600 text-3xl text-center">
            All Books can only be accessed for logged in users
          </h1>
          <Link className="text-blue-600 underline" to={"/login"}>
            Click here to login
          </Link>
          <div className="flex justify-center">
            <img
              className="w-100"
              src="https://cdn-icons-gif.flaticon.com/17905/17905764.gif"
              alt="Login gif"
            />
          </div>
        </div>
      )} */}
    </>
  );
};

export default Resorts;
