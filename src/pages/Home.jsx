import React from "react";
import Header from "../components/Header";
// import Swiper core and required modules
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import { Link } from "react-router-dom";
import img1 from "../assets/images/banner-01.webp";

import img2 from "../assets/images/Banner-01.jpg";
import img3 from "../assets/images/banner-02.webp";
import img4 from "../assets/images/banner-03.avif";
import Footer from "../components/Footer";

import cardImg1 from "../assets/images/resorts/resort-01.png";

import cardImg2 from "../assets/images/resorts/resort-02.png";

import cardImg3 from "../assets/images/resorts/resort-03.png";

import cardImg4 from "../assets/images/resorts/res11.webp";

import { Accordion, AccordionContent, AccordionPanel, AccordionTitle } from "flowbite-react";
import { FaHotel, FaPlane, FaMapMarkedAlt, FaHeadset } from "react-icons/fa";

const Home = () => {


  const services = [
  {
    icon: <FaHotel size={30} />,
    title: "Hotel Booking",
    description:
      "Book the best hotels and resorts at affordable prices with verified reviews.",
  },
  {
    icon: <FaPlane size={30} />,
    title: "Travel Assistance",
    description:
      "Find the best flight deals for domestic and international destinations.",
  },
  {
    icon: <FaMapMarkedAlt size={30} />,
    title: "Tour Packages",
    description:
      "Explore customized travel packages designed for unforgettable experiences.",
  },
  {
    icon: <FaHeadset size={30} />,
    title: "24/7 Support",
    description:
      "Our support team is available anytime to assist you during your journey.",
  },
];

  return (
    <>
      <Header />

      <div className="mt-20">
        <div className="black-lay"></div>
          <Swiper
            // install Swiper modules
            modules={[Navigation, Pagination, Scrollbar, A11y]}
            spaceBetween={50}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
            onSwiper={(swiper) => console.log(swiper)}
            onSlideChange={() => console.log("slide change")}
          >
            <SwiperSlide>
              <Link>
                <img className="w-full h-120" src={img1} alt="slide img" />
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link>
                <img className="w-full h-120" src={img2} alt="slide img" />
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link>
                <img className="w-full h-120" src={img3} alt="slide img" />
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link>
                <img className="w-full h-120" src={img4} alt="slide img" />
              </Link>
            </SwiperSlide>
          </Swiper>
        
      </div>

      <section>
        <div className="bg-white shadow-sm px-20 py-10">
          <Swiper
            slidesPerView={1}
            spaceBetween={10}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 40,
              },
              1024: {
                slidesPerView: 5,
                spaceBetween: 50,
              },
            }}
            modules={[Pagination]}
            className="mySwiper"
          >
            <SwiperSlide>
              <div className="h-75 p-2">
                <div className="card-top">
                  <img src={cardImg1} alt="card-img" />
                </div>
                <div className="card-cont text-center p-2">
                  <h2>Resorts1</h2>
                    <h3>Alappy</h3>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide> <div className="h-75 p-2">
                <div className="card-top">
                  <img src={cardImg1} alt="card-img" />
                </div>
                <div className="card-cont text-center p-2">
                  <h2>Tea Valley</h2>
                    <h3>Munnar</h3>
                </div>
              </div></SwiperSlide>
            <SwiperSlide> <div className="h-75 p-2">
                <div className="card-top">
                  <img src={cardImg2} alt="card-img" />
                </div>
                <div className="card-cont text-center p-2">
                  <h2>Water Lilly</h2>
                    <h3>Alappy</h3>
                </div>
              </div></SwiperSlide>
            <SwiperSlide> <div className="h-75 p-2">
                <div className="card-top">
                  <img src={cardImg3} alt="card-img" />
                </div>
                <div className="card-cont text-center p-2">
                  <h2>Hill station</h2>
                    <h3>Wayyanad</h3>
                </div>
              </div></SwiperSlide>
            <SwiperSlide> <div className="h-75 p-2">
                <div className="card-top">
                  <img src={cardImg4} alt="card-img" />
                </div>
                <div className="card-cont text-center p-2">
                  <h2>Resorts</h2>
                    <h3>Alappy</h3>
                </div>
              </div></SwiperSlide>
            <SwiperSlide> <div className="h-75 p-2">
                <div className="card-top">
                  <img src={cardImg1} alt="card-img" />
                </div>
                <div className="card-cont text-center p-2">
                  <h2>Resorts1</h2>
                    <h3>Alappy</h3>
                </div>
              </div></SwiperSlide>
            
          </Swiper>
        </div>
      </section>

      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              About <span className="text-cyan-500">TravelGo</span>
            </h2>

            <p className="text-gray-600 leading-7 mb-4">
              TravelGo is a modern travel booking platform that helps you
              discover breathtaking destinations, book premium hotels, and enjoy
              unforgettable travel experiences across the globe.
            </p>

            <p className="text-gray-600 leading-7 mb-6">
              Our mission is to make travel simple, affordable, and accessible
              for everyone. Whether you're planning a family vacation,
              honeymoon, or solo adventure, we’ve got you covered.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl shadow">
                <h4 className="font-semibold text-gray-800">
                  🌍 500+ Destinations
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  Handpicked places worldwide
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow">
                <h4 className="font-semibold text-gray-800">🏨 Best Hotels</h4>
                <p className="text-sm text-gray-500 mt-1">
                  Verified stays & resorts
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow">
                <h4 className="font-semibold text-gray-800">💰 Best Price</h4>
                <p className="text-sm text-gray-500 mt-1">
                  Affordable travel packages
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow">
                <h4 className="font-semibold text-gray-800">📞 24/7 Support</h4>
                <p className="text-sm text-gray-500 mt-1">
                  We’re here anytime you need
                </p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
              alt="Travel"
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>
      {/* service section */}
       <section className="py-16 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Our <span className="text-cyan-500">Services</span>
          </h2>
          <p className="text-gray-600 mt-4">
            We provide the best travel services to make your journey smooth and memorable.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition duration-300 text-center"
            >
              <div className="text-cyan-500 mb-4 flex justify-center">
                {service.icon}
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {service.title}
              </h3>

              <p className="text-gray-600 text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>

      <section className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10">
            Frequently Asked <span className="text-cyan-500">Questions</span>
          </h2>

          <div className="space-y-4">
            {/* {faqData.map((faq, index) => ( */}

              <Accordion>
      <AccordionPanel>
        <AccordionTitle>What is Travelora</AccordionTitle>
        <AccordionContent>
          <p className="mb-2 text-gray-500 dark:text-gray-400">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Adipisci maiores molestias dolor nisi nobis necessitatibus? Eaque, perferendis commodi! Exercitationem deserunt ex optio, doloribus soluta accusamus voluptatibus perspiciatis tenetur itaque et.
          </p>
         
        </AccordionContent>
      </AccordionPanel>
      <AccordionPanel>
        <AccordionTitle>How to book Hotels in this platform?</AccordionTitle>
        <AccordionContent>
          <p className="mb-2 text-gray-500 dark:text-gray-400">
           Lorem ipsum dolor, sit amet consectetur adipisicing elit. Harum reiciendis ratione libero culpa blanditiis rem deleniti! Perferendis, sint illo! Amet nobis praesentium aliquam quia repellat quos totam, ducimus nesciunt officia?
          </p>
          <p className="text-gray-500 dark:text-gray-400">
            Check out the website
            
          </p>
        </AccordionContent>
      </AccordionPanel>
      <AccordionPanel>
        <AccordionTitle>What are the differences between other travels</AccordionTitle>
        <AccordionContent>
          <p className="mb-2 text-gray-500 dark:text-gray-400">
           Lorem, ipsum dolor sit amet consectetur adipisicing elit. Atque debitis excepturi earum enim laboriosam, recusandae dignissimos, adipisci architecto quo dolorem rerum, ipsa quaerat sapiente aliquid. Qui et molestiae eos quasi?
          </p>
         
          <p className="mb-2 text-gray-500 dark:text-gray-400">Know more about these technologies:</p>
          <ul className="list-disc pl-5 text-gray-500 dark:text-gray-400">
            <li>
              <a href="https://flowbite.com/pro/" className="text-cyan-600 hover:underline dark:text-cyan-500">
                Flowbite Pro
              </a>
            </li>
            <li>
              <a
                href="https://tailwindui.com/"
                rel="nofollow"
                className="text-cyan-600 hover:underline dark:text-cyan-500"
              >
                Tailwind UI
              </a>
            </li>
          </ul>
        </AccordionContent>
      </AccordionPanel>
    </Accordion>

            {/* ))} */}
          </div>
        </div>
      </section>
     
    </>
  );
};

export default Home;
