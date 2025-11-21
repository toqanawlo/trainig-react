import React from "react";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";
import "../components/styles.css";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
function Api() {
  const [fetchedData, setFetchedData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [search,setSearch]=useState("");
const filteredData=fetchedData.filter((item)=>  
item.name.toLowerCase().includes(search.toLowerCase()));
  useEffect(() => {
    const getData = async () => {
      try {
        setIsLoading(true);
        const res = await fetch("https://rickandmortyapi.com/api/character");
        const data = await res.json();

        if (res.status === 200) {
          setFetchedData(data.results);
          setIsLoading(false);
        }

        console.log(data);
      } catch (error) {
        setIsLoading(false);
        console.log(error);
      }
    };
    getData();

  }, []);

  return (
    <>
   
      <h1 className="text-3xl  font-bold text-white p-2 mb-6 text-center">
        The Characters
      </h1>
     <div className="flex justify-center">  <input 
      placeholder="Search"
     type="text"
      value={search}
      onChange={(e)=> setSearch(e.target.value)}
      className="bg-white w-90 text-black  p-2   "
      ></input></div>
      <Swiper

        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination]}
        className="mySwiper"
      >
        {isLoading && (
          <p className="text-white font-bold text-center">Loading...</p>
        )}
        {!isLoading && fetchedData && (
          <div className="flex justify-center items-center">
            {filteredData.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="relative w-60 h-80 rounded-2xl bg-black overflow-hidden border-2 border-red-700 flex flex-col items-center justify-end p-4 ">
                  <div className="absolute inset-0  backdrop-blur-lg"></div>
                  <img
                    src={item.image}
                    alt={item.name}
                    className=" object-cover rounded-xl relative z-10 mb-2"
                  />
                  <div className="relative z-10 text-center text-white">
                    <p className="font-bold text-lg">{item.name}</p>
                    <p className="text-sm text-red-700">{item.species}</p>
                    <p className="text-sm">{item.status}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </div>
        )}
      </Swiper>
    </>
  );
}

export default Api;
