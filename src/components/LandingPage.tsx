import React from 'react'

const LandingPage = () => {
  return (
     <section className="w-full h-fit p-[106.67px] flex gap-[106.67px] items-center">
      <div className="flex flex-col w-full h-fit gap-[64px]">
        <section className="flex flex-col w-[952px] h-fit gap-[42.67px]">
          <div className="w-full h-fit flex flex-col gap-[10.67px] ">
            <h1 className="w-[952px] h-[80px] font-extrabold text-[72px] text-[#0F172A]">Collectible Sneakers</h1>
          </div>
          <p className="font-[400] text-[18px] h-[58px] w-[952px] text-[#0F172A]">Sit elit feugiat turpis sed integer integer accumsan turpis. Sed suspendisse nec lorem mauris. Pharetra, eu imperdiet ipsum ultrices amet.</p>
          <div className="h-fit w-fit flex gap-[21.33px] text-[#78350F] items-center justify-center">
            <button className="w-fit h-fit  flex rounded-[10.67px] p-[21.33px] border-[2.67px]">
              <div className="w-fit h-fit px-[21.33px]">
                <p className="w-[115px] h-[24px] font-[500] text-[20px] tracking-[0.5px]">Sign up now</p>
              </div>
            </button>
            <button className="flex w-fit h-fit rounded-[10.67px] py-[16px] px-[10.67px] items-center">
              <div className="w-[32px] h-[32px] flex items-center justify-center">
                <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.3333 26.6667C5.96933 26.6667 0 20.6973 0 13.3333C0 5.96933 5.96933 0 13.3333 0C20.6973 0 26.6667 5.96933 26.6667 13.3333C26.6667 20.6973 20.6973 26.6667 13.3333 26.6667ZM13.3333 24C16.1623 24 18.8754 22.8762 20.8758 20.8758C22.8762 18.8754 24 16.1623 24 13.3333C24 10.5044 22.8762 7.79125 20.8758 5.79086C18.8754 3.79047 16.1623 2.66667 13.3333 2.66667C10.5044 2.66667 7.79125 3.79047 5.79086 5.79086C3.79047 7.79125 2.66667 10.5044 2.66667 13.3333C2.66667 16.1623 3.79047 18.8754 5.79086 20.8758C7.79125 22.8762 10.5044 24 13.3333 24ZM18.8347 15.6613L13.428 19.5253C12.2213 20.3867 10.588 20.044 9.77867 18.7573C9.48658 18.2895 9.33224 17.7488 9.33333 17.1973V9.46933C9.33333 7.92267 10.5107 6.66667 11.9627 6.66667C12.484 6.66667 12.9947 6.832 13.428 7.14133L18.8347 11.0053C20.0413 11.868 20.3627 13.608 19.5547 14.8947C19.3668 15.1946 19.1222 15.455 18.8347 15.6613ZM11.9627 9.46933V17.1973L17.3693 13.3333L11.9627 9.46933Z" fill="#78350F"/>
                </svg>
              </div>
              <div className="flex w-fit h-fit px-[10.67px] items-center">
                <p className="w-[96px] h-[24px] font-[500] text-[16px] tracking-[0.4px]">Watch Demo</p>
              </div>
            </button>
          </div>
        </section>
      </div>
      <div className="w-[648px] h-[564px] flex items-center relative">
          <div className="absolute bg-[url(src/assets/MainShoe.png)] bg-cover bg-center -left-38 bottom-15 w-[770px] h-[617.33px]"></div>
          <div className="flex w-[489.33px] h-[496px] top-[68px] left-[68px] rounded-[66.67px] gap-[13.33px] bg-[#FBBF24]"></div>
      </div>
    </section>
  )
}

export default LandingPage