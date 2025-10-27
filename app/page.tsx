"use client";
import { useState } from "react";
export default function Home() {
  const [activeTab, setActiveTab] = useState<'about' | 'experiences' | 'recommended'>('about');
  const [images, setImages] = useState<string[]>([
    "/Gemini_Generated_Image_3i6k2n3i6k2n3i6k.png",
    "/Gemini_Generated_Image_3i6k2n3i6k2n3i6k.png",
    "/Gemini_Generated_Image_3i6k2n3i6k2n3i6k.png",
    "/Gemini_Generated_Image_3i6k2n3i6k2n3i6k.png",
    "/Gemini_Generated_Image_3i6k2n3i6k2n3i6k.png",
    "/Gemini_Generated_Image_3i6k2n3i6k2n3i6k.png",
  ]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [hoveredImageIndex, setHoveredImageIndex] = useState<number | null>(null);
  const [hoverSide, setHoverSide] = useState<'left' | 'right' | null>(null);
  const handleAddImage = () => {
    const randomId = Date.now();
    setImages([...images, "/Gemini_Generated_Image_3i6k2n3i6k2n3i6k.png"]);
  };
  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => Math.max(0, prev - 1));
  };
  const handleNextImage = () => {
    if (currentImageIndex < 1) {
      setCurrentImageIndex(1);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#373E44] via-[#2A2E33] to-[#191B1F] flex items-center justify-center p-4 md:p-8 lg:p-12">
      <div className="w-full max-w-[1728px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr,720px] gap-8 items-start">
        <div className="hidden lg:block"></div>
        <div className="flex flex-col gap-6 w-full max-w-[720px]">
          <div className="bg-[#363C43] rounded-[18.89px] shadow-[5.67px_5.67px_3.78px_0_rgba(0,0,0,0.40),_2px_0_4px_0_rgba(0,0,0,0.3),_0_2px_4px_0_rgba(0,0,0,0.3)] p-6 pb-8 relative min-h-[316px] border border-[#4A4E54]">
            <div className="absolute left-3 top-5 flex flex-col items-center gap-[105px]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.3846 18C13.3846 18.2738 13.3034 18.5415 13.1513 18.7692C12.9991 18.9969 12.7829 19.1744 12.5299 19.2792C12.2769 19.384 11.9985 19.4114 11.7299 19.358C11.4613 19.3046 11.2146 19.1727 11.0209 18.9791C10.8273 18.7854 10.6954 18.5387 10.642 18.2701C10.5886 18.0015 10.616 17.7231 10.7208 17.4701C10.8256 17.2171 11.0031 17.0009 11.2308 16.8487C11.4585 16.6966 11.7262 16.6154 12 16.6154C12.3672 16.6154 12.7194 16.7613 12.9791 17.0209C13.2387 17.2806 13.3846 17.6328 13.3846 18ZM12 5.53846C9.45462 5.53846 7.38462 7.40192 7.38462 9.69231V10.1538C7.38462 10.3987 7.48187 10.6334 7.65498 10.8066C7.82809 10.9797 8.06288 11.0769 8.3077 11.0769C8.55251 11.0769 8.7873 10.9797 8.96041 10.8066C9.13352 10.6334 9.23077 10.3987 9.23077 10.1538V9.69231C9.23077 8.42308 10.4735 7.38461 12 7.38461C13.5265 7.38461 14.7692 8.42308 14.7692 9.69231C14.7692 10.9615 13.5265 12 12 12C11.7552 12 11.5204 12.0972 11.3473 12.2704C11.1742 12.4435 11.0769 12.6783 11.0769 12.9231V13.8462C11.0769 14.091 11.1742 14.3258 11.3473 14.4989C11.5204 14.672 11.7552 14.7692 12 14.7692C12.2448 14.7692 12.4796 14.672 12.6527 14.4989C12.8258 14.3258 12.9231 14.091 12.9231 13.8462V13.7631C15.0277 13.3765 16.6154 11.6977 16.6154 9.69231C16.6154 7.40192 14.5454 5.53846 12 5.53846ZM24 12C24 14.3734 23.2962 16.6934 21.9776 18.6668C20.6591 20.6402 18.7849 22.1783 16.5922 23.0865C14.3995 23.9948 11.9867 24.2324 9.65892 23.7694C7.33115 23.3064 5.19295 22.1635 3.51472 20.4853C1.83649 18.807 0.693605 16.6689 0.230582 14.3411C-0.232441 12.0133 0.00519941 9.60051 0.913451 7.4078C1.8217 5.21508 3.35977 3.34094 5.33316 2.02236C7.30655 0.703788 9.62663 0 12 0C15.1816 0.00335979 18.2319 1.26872 20.4816 3.51843C22.7313 5.76814 23.9966 8.81843 24 12ZM22.1538 12C22.1538 9.99176 21.5583 8.02861 20.4426 6.35882C19.3269 4.68903 17.7411 3.38759 15.8857 2.61907C14.0303 1.85055 11.9887 1.64947 10.0191 2.04126C8.04943 2.43305 6.24019 3.40011 4.82015 4.82015C3.40011 6.24019 2.43305 8.04943 2.04126 10.0191C1.64947 11.9887 1.85055 14.0303 2.61907 15.8857C3.38759 17.7411 4.68904 19.3269 6.35883 20.4426C8.02862 21.5583 9.99176 22.1538 12 22.1538C14.692 22.1508 17.2729 21.08 19.1765 19.1765C21.08 17.2729 22.1508 14.692 22.1538 12Z" fill="url(#paint0_linear_1_107)"/>
                <defs>
                  <linearGradient id="paint0_linear_1_107" x1="19.5" y1="27.5" x2="3.5" y2="2" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4A4E54"/>
                    <stop offset="1" stopColor="#A3ADBA"/>
                  </linearGradient>
                </defs>
              </svg>
              <div className="grid grid-cols-2 gap-[1.376px] w-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="w-[9.312px] h-[9.312px] rounded-[1.164px] bg-[#4A4E54]"></div>
                ))}
              </div>
            </div>
            <div className="bg-[#171717] rounded-[23px] shadow-[inset_0_4.96px_12.4px_2.48px_rgba(0,0,0,0.25)] p-[6px] mb-8 ml-11 border-2 border-[#6B7280]">
              <div className="flex items-center gap-[6px] relative">
                <div
                  className="absolute bg-[#28292F] rounded-2xl shadow-[-8.433px_-16.867px_50.6px_-16.867px_#485B71,_13.493px_16.867px_67.467px_8.433px_#0A0A0A] transition-all duration-500 ease-in-out"
                  style={{
                    width: 'calc(33.333% - 4px)',
                    height: 'calc(100% - 0px)',
                    left: activeTab === 'about' ? '0px' : activeTab === 'experiences' ? 'calc(33.333% + 2px)' : 'calc(66.666% + 4px)',
                    top: '0px',
                  }}
                />
                <button
                  onClick={() => setActiveTab('about')}
                  className={`flex-1 px-6 py-[10px] rounded-2xl text-lg font-poppins transition-all duration-300 leading-[16.12px] relative z-10 ${
                    activeTab === 'about'
                      ? 'text-white'
                      : 'text-[#A3ADB2] hover:bg-[#28292F]/50 hover:text-white'
                  }`}
                >
                  About Me
                </button>
                <button
                  onClick={() => setActiveTab('experiences')}
                  className={`flex-1 px-6 py-[10px] rounded-2xl text-lg font-poppins transition-all duration-300 leading-[16.12px] relative z-10 ${
                    activeTab === 'experiences'
                      ? 'text-white'
                      : 'text-[#A3ADB2] hover:bg-[#28292F]/50 hover:text-white'
                  }`}
                >
                  Experiences
                </button>
                <button
                  onClick={() => setActiveTab('recommended')}
                  className={`flex-1 px-6 py-[10px] rounded-2xl text-lg font-poppins transition-all duration-300 leading-[16.12px] relative z-10 ${
                    activeTab === 'recommended'
                      ? 'text-white'
                      : 'text-[#A3ADB2] hover:bg-[#28292F]/50 hover:text-white'
                  }`}
                >
                  Recommended
                </button>
              </div>
            </div>
            <div className="px-2 ml-11 pr-8">
              <p className="text-[#969696] text-xl font-jakarta leading-[1.5]">
                Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.
                <br /><br />
                I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...
              </p>
            </div>
            <div className="absolute right-[13px] top-[111px] w-2 h-16 rounded-lg bg-gradient-to-b from-[#888989] via-[#6B6C6D] to-[#4A4E54] shadow-[4px_4px_4.9px_0_rgba(0,0,0,0.25)]"></div>
          </div>
          <div className="h-1 rounded-[2.459px] bg-[linear-gradient(0deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0.05)_100%),linear-gradient(180deg,rgba(40,40,40,0.1)_0%,rgba(248,248,248,0.1)_100%)] shadow-[0_4px_4px_0_rgba(0,0,0,0.33)] backdrop-blur-[4.92px]"></div>
          <div className="bg-[#363C43] rounded-[18.89px] shadow-[5.67px_5.67px_3.78px_0_rgba(0,0,0,0.40),_2px_0_4px_0_rgba(0,0,0,0.3),_0_2px_4px_0_rgba(0,0,0,0.3)] p-6 pb-8 relative min-h-[330px] border border-[#4A4E54]">
            <div className="absolute left-3 top-5 flex flex-col items-center gap-[105px]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.3846 18C13.3846 18.2738 13.3034 18.5415 13.1513 18.7692C12.9991 18.9969 12.7829 19.1744 12.5299 19.2792C12.2769 19.384 11.9985 19.4114 11.7299 19.358C11.4613 19.3046 11.2146 19.1727 11.0209 18.9791C10.8273 18.7854 10.6954 18.5387 10.642 18.2701C10.5886 18.0015 10.616 17.7231 10.7208 17.4701C10.8256 17.2171 11.0031 17.0009 11.2308 16.8487C11.4585 16.6966 11.7262 16.6154 12 16.6154C12.3672 16.6154 12.7194 16.7613 12.9791 17.0209C13.2387 17.2806 13.3846 17.6328 13.3846 18ZM12 5.53846C9.45462 5.53846 7.38462 7.40192 7.38462 9.69231V10.1538C7.38462 10.3987 7.48187 10.6334 7.65498 10.8066C7.82809 10.9797 8.06288 11.0769 8.3077 11.0769C8.55251 11.0769 8.7873 10.9797 8.96041 10.8066C9.13352 10.6334 9.23077 10.3987 9.23077 10.1538V9.69231C9.23077 8.42308 10.4735 7.38461 12 7.38461C13.5265 7.38461 14.7692 8.42308 14.7692 9.69231C14.7692 10.9615 13.5265 12 12 12C11.7552 12 11.5204 12.0972 11.3473 12.2704C11.1742 12.4435 11.0769 12.6783 11.0769 12.9231V13.8462C11.0769 14.091 11.1742 14.3258 11.3473 14.4989C11.5204 14.672 11.7552 14.7692 12 14.7692C12.2448 14.7692 12.4796 14.672 12.6527 14.4989C12.8258 14.3258 12.9231 14.091 12.9231 13.8462V13.7631C15.0277 13.3765 16.6154 11.6977 16.6154 9.69231C16.6154 7.40192 14.5454 5.53846 12 5.53846ZM24 12C24 14.3734 23.2962 16.6934 21.9776 18.6668C20.6591 20.6402 18.7849 22.1783 16.5922 23.0865C14.3995 23.9948 11.9867 24.2324 9.65892 23.7694C7.33115 23.3064 5.19295 22.1635 3.51472 20.4853C1.83649 18.807 0.693605 16.6689 0.230582 14.3411C-0.232441 12.0133 0.00519941 9.60051 0.913451 7.4078C1.8217 5.21508 3.35977 3.34094 5.33316 2.02236C7.30655 0.703788 9.62663 0 12 0C15.1816 0.00335979 18.2319 1.26872 20.4816 3.51843C22.7313 5.76814 23.9966 8.81843 24 12ZM22.1538 12C22.1538 9.99176 21.5583 8.02861 20.4426 6.35882C19.3269 4.68903 17.7411 3.38759 15.8857 2.61907C14.0303 1.85055 11.9887 1.64947 10.0191 2.04126C8.04943 2.43305 6.24019 3.40011 4.82015 4.82015C3.40011 6.24019 2.43305 8.04943 2.04126 10.0191C1.64947 11.9887 1.85055 14.0303 2.61907 15.8857C3.38759 17.7411 4.68904 19.3269 6.35883 20.4426C8.02862 21.5583 9.99176 22.1538 12 22.1538C14.692 22.1508 17.2729 21.08 19.1765 19.1765C21.08 17.2729 22.1508 14.692 22.1538 12Z" fill="url(#paint0_linear_1_119)"/>
                <defs>
                  <linearGradient id="paint0_linear_1_119" x1="19.5" y1="27.5" x2="3.5" y2="2" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4A4E54"/>
                    <stop offset="1" stopColor="#A3ADBA"/>
                  </linearGradient>
                </defs>
              </svg>
              <div className="grid grid-cols-2 gap-[1.376px] w-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="w-[9.312px] h-[9.312px] rounded-[1.164px] bg-[#4A4E54]"></div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between mb-8 ml-11">
              <div className="bg-[#171717] rounded-[20px] shadow-[inset_0_4px_10px_2px_rgba(0,0,0,0.25)] px-6 py-4">
                <h2 className="text-white text-xl font-poppins">Gallery</h2>
              </div>
              <div className="flex items-center gap-6">
                <button
                  onClick={handleAddImage}
                  className="bg-[rgba(255,255,255,0.03)] backdrop-blur-[52.28px] rounded-[104px] px-5 py-3 shadow-[-0.5px_-0.5px_6.9px_0_rgba(255,255,255,0.25),_9px_10px_7.1px_0_rgba(0,0,0,0.40),_inset_0_0_48.906px_0_rgba(255,255,255,0.05),_inset_0_3.26px_3.26px_0_rgba(255,255,255,0.15)] flex items-center gap-2 transition-all hover:bg-[rgba(255,255,255,0.05)]"
                >
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="Demo-main\\public\\architecture.jpg">
                    <path d="M5.29227 10.0807C5.29227 10.2812 5.37192 10.4735 5.51371 10.6153C5.6555 10.7571 5.8478 10.8367 6.04832 10.8367C6.24883 10.8367 6.44114 10.7571 6.58292 10.6153C6.72471 10.4735 6.80436 10.2812 6.80436 10.0807V6.80449H10.0806C10.2811 6.80449 10.4734 6.72483 10.6152 6.58305C10.757 6.44126 10.8366 6.24895 10.8366 6.04844C10.8366 5.84792 10.757 5.65562 10.6152 5.51383C10.4734 5.37204 10.2811 5.29239 10.0806 5.29239H6.80436V2.01618C6.80436 1.81566 6.72471 1.62336 6.58292 1.48157C6.44114 1.33979 6.24883 1.26013 6.04832 1.26013C5.8478 1.26013 5.6555 1.33979 5.51371 1.48157C5.37192 1.62336 5.29227 1.81566 5.29227 2.01618V5.29239H2.01606C1.81554 5.29239 1.62324 5.37204 1.48145 5.51383C1.33966 5.65562 1.26001 5.84792 1.26001 6.04844C1.26001 6.24895 1.33966 6.44126 1.48145 6.58305C1.62324 6.72483 1.81554 6.80449 2.01606 6.80449H5.29227V10.0807Z" fill="white"/>
                  </svg>
                  <span className="text-white text-xs font-bold uppercase tracking-wide font-jakarta leading-[6.293px]">Add Image</span>
                </button>
                <div className="flex items-center gap-4">
                  <button
                    onClick={handlePrevImage}
                    className="w-[45px] h-[45px] rounded-full bg-gradient-to-br from-[#303439] to-[#161718] shadow-[4px_5px_30px_5px_rgba(16,18,19,1),-5px_-3px_30px_-10px_rgba(150,190,231,1)] flex items-center justify-center transition-all hover:scale-110 hover:shadow-[4px_5px_30px_5px_rgba(16,18,19,1),-5px_-3px_30px_-10px_rgba(150,190,231,1),0_0_20px_rgba(150,190,231,0.6)]"
                  >
                    <svg width="13" height="15" viewBox="0 0 13 15" fill="none" xmlns="Demo-main\\public\\architecture.jpg">
                      <path d="M7.59676 7.37646H3.40234" stroke="#6F787C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M5.40234 9.37646L3.40234 7.37646L5.40234 5.37646" stroke="#6F787C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="w-[45px] h-[45px] rounded-full bg-gradient-to-br from-[#303439] to-[#161718] shadow-[4px_5px_30px_5px_rgba(16,18,19,1),-5px_-3px_30px_-10px_rgba(150,190,231,1)] flex items-center justify-center transition-all hover:scale-110 hover:shadow-[4px_5px_30px_5px_rgba(16,18,19,1),-5px_-3px_30px_-10px_rgba(150,190,231,1),0_0_20px_rgba(150,190,231,0.6)]"
                  >
                    <svg width="13" height="15" viewBox="0 0 13 15" fill="none" xmlns="Demo-main\\public\\architecture.jpg">
                      <path d="M5.59676 7.37646H9.79118" stroke="#6F787C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M7.59676 5.37646L9.59676 7.37646L7.59676 9.37646" stroke="#6F787C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="ml-11 pr-6 overflow-hidden" style={{ width: '602px', paddingTop: '20px', paddingBottom: '20px', marginTop: '-20px', marginBottom: '-20px' }}>
              <div className="flex gap-4 transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentImageIndex * (190 + 16)}px)` }}>
                {images.map((img, idx) => {
                  const isHovered = hoveredImageIndex === idx;
                  const isNearby = hoveredImageIndex !== null && Math.abs(idx - hoveredImageIndex) === 1 &&
                    ((hoverSide === 'right' && idx === hoveredImageIndex + 1) ||
                     (hoverSide === 'left' && idx === hoveredImageIndex - 1));
                  const shouldPopUp = isHovered || isNearby;
                  const shouldShowColor = isHovered || isNearby;
                  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const midpoint = rect.width / 2;
                    const offsetX = e.clientX - rect.left;
                    setHoverSide(offsetX < midpoint ? 'left' : 'right');
                  };
                  return (
                    <div
                      key={idx}
                      className="flex-shrink-0 w-[190px] h-[179px] rounded-3xl overflow-hidden cursor-pointer transition-all duration-300"
                      onMouseEnter={() => setHoveredImageIndex(idx)}
                      onMouseMove={handleMouseMove}
                      onMouseLeave={() => {
                        setHoveredImageIndex(null);
                        setHoverSide(null);
                      }}
                      style={{
                        transform: shouldPopUp ? 'translateY(-10px) scale(1.05)' : 'translateY(0) scale(1)',
                      }}
                    >
                      <img
                        src={img}
                        alt={`Gallery image ${idx + 1}`}
                        className="w-full h-full object-cover transition-all duration-300"
                        style={{
                          filter: shouldShowColor ? 'grayscale(0%)' : 'grayscale(100%)',
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="h-1 rounded-[2.459px] bg-[linear-gradient(0deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0.05)_100%),linear-gradient(180deg,rgba(40,40,40,0.1)_0%,rgba(248,248,248,0.1)_100%)] shadow-[0_4px_4px_0_rgba(0,0,0,0.33)] backdrop-blur-[4.92px]"></div>
        </div>
      </div>
    </div>
  );
}