import React from 'react'

const Collection = () => {
  return (
    <section className="w-full h-fit flex flex-col border-y-[1.33px] p-[106.67px] gap-[106.67px] border-[#E2E8F0] bg-[#0F172A]">
      <div className="flex w-full h-fit gap-[106.67px]">
        <section className="flex flex-col w-[1289.33px] h-fit gap-[42.67px]">
          <div className="felx felx-col w-full h-fit gap-[10.67px] text-[#FFFFFF]">
            <h2 className="font-extrabold text-[56px] w-[1289.33px] h-[62px]">The best of the best</h2>
          </div>
        </section>
        <button className="flex w-fit h-fit rounded-[10.67px] border-[2.67px] py-[26.67px] px-[32px] border-[#FFFFFF]">
          <div className="flex w-fit h-fit px-[32px] text-[#FFFFFF]">
            <p className="w-[137px] h-[24px] font-bold text-[24px]">Sign up now</p>
          </div>
        </button>
      </div>
      <div className="flex w-full h-fit gap-[64px]">
        <div className="w-[1810.67px] h-[702px] relative right-[60px] top-[60px]">
          <div className="w-[361.33px] h-[361.33px] absolute top-[276px] rounded-[66.67px] opacity-[75%] bg-[#BE185D]"></div>
          <div className="w-[214.67px] h-[214.67px] absolute left-[609.33px] rounded-[66.67px] opacity-[75%] bg-[#0369A1]"></div>
          <div className="w-[173.33px] h-[173.33px] absolute top-[433.33px] left-[1030px] rounded-[40px] opacity-[75%] bg-[#B45309]"></div>
          <div className="w-[269.33px] h-[269.33px] absolute top-[433.33px] left-[1356px] rounded-[40px] opacity-[75%] bg-[#A21CAF]"></div>
          <div className="w-[309.33px] h-[309.33px] absolute top-[85.33px] left-[1501.33px] rounded-[66.67px] opacity-[75%] bg-[#15803D]"></div>
        </div>
        <div className="flex flex-col w-[526.22px] h-fit rounded-[13.33px] border-[1.33px] bg-[#0F172A] relative top-[50px] shadow-[0_0_15px_0px_rgba(255,255,255,0.07)] shadow-[0_25px_50px_-12px_rgba(255,255,255,0.25)] relative right-[60px] top-[100px]">
          <img src="src\assets\Shoe_01.jpg" alt="Shoe_02" className="w-[526.22px] h-[293.33px] object-cover object-center rounded-t-[13.33px]" />
          <div className="flex flex-col w-full h-fit pt-[42.67px] px-[42.67px] gap-[21.33px] text-[#FFFFFF]">
            <div className="flex flex-col w-full h-fit gap-[5.33px]">
              <div className="flex w-full h-fit gap-[10.67px]">
                <p className="w-[440.89px] h-[27px] font-bold text-[24px] w-[440.89px] h-[27px]">Title</p>
              </div>
            </div>
            <p className="w-[440.89px] h-[58px] font-400 text-[18px]">Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.</p>
          </div>
            <div className="flex w-full h-fit p-[42.67px] gap-[21.33px] text-[#FFFFFF]">
            <button className="flex w-full h-fit rounded-[10.67px] border-[2.67px] p-[21.33px] items-center justify-center">
              <div className="w-[32px] h-[32px] relative">
                <svg width="24" height="22" viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[23.96px] h-[21.33px] top-[8.33px] left-[4.04px] absolute">
                  <path d="M9.29198 21.3333C8.58474 21.3333 7.90646 21.0524 7.40637 20.5523C6.90627 20.0522 6.62532 19.3739 6.62532 18.6667C6.62532 17.9594 6.90627 17.2811 7.40637 16.781C7.90646 16.281 8.58474 16 9.29198 16C9.99923 16 10.6775 16.281 11.1776 16.781C11.6777 17.2811 11.9586 17.9594 11.9586 18.6667C11.9586 19.3739 11.6777 20.0522 11.1776 20.5523C10.6775 21.0524 9.99923 21.3333 9.29198 21.3333ZM18.6253 21.3333C17.9181 21.3333 17.2398 21.0524 16.7397 20.5523C16.2396 20.0522 15.9586 19.3739 15.9586 18.6667C15.9586 17.9594 16.2396 17.2811 16.7397 16.781C17.2398 16.281 17.9181 16 18.6253 16C19.3326 16 20.0108 16.281 20.5109 16.781C21.011 17.2811 21.292 17.9594 21.292 18.6667C21.292 19.3739 21.011 20.0522 20.5109 20.5523C20.0108 21.0524 19.3326 21.3333 18.6253 21.3333ZM1.24132 2.564C0.908466 2.55326 0.592838 2.41349 0.361181 2.17424C0.129524 1.93499 0 1.61502 0 1.282C0 0.948975 0.129524 0.629006 0.361181 0.389757C0.592838 0.150507 0.908466 0.0107357 1.24132 0L2.77598 0C3.97865 0 5.01865 0.834667 5.27998 2.008L6.95065 9.53067C7.21198 10.704 8.25198 11.5387 9.45465 11.5387H19.4706L21.3933 3.84533H8.93332C8.6036 3.83029 8.29237 3.68872 8.06436 3.45007C7.83635 3.21142 7.70912 2.89406 7.70912 2.564C7.70912 2.23394 7.83635 1.91658 8.06436 1.67793C8.29237 1.43928 8.6036 1.29771 8.93332 1.28267H21.3933C21.7831 1.28255 22.1678 1.3713 22.5181 1.54218C22.8684 1.71305 23.1752 1.96155 23.4151 2.26878C23.6549 2.57601 23.8216 2.93388 23.9024 3.31519C23.9832 3.69651 23.976 4.09122 23.8813 4.46933L21.9587 12.16C21.82 12.7149 21.4999 13.2076 21.049 13.5596C20.5982 13.9116 20.0426 14.1028 19.4706 14.1027H9.45465C8.28771 14.1028 7.15561 13.705 6.24533 12.9748C5.33505 12.2446 4.70103 11.2258 4.44798 10.0867L2.77598 2.564H1.24132Z" fill="white"/>
                </svg>
              </div>
              <div className="flex w-fit h-fit px-[21.33px]">
                <p className="font-[500px] text-[20px] w-[82px] h-[24px] tracking-[0.4px]">Buy Now</p>
              </div>
            </button>
          </div>
        </div>
        <div className="flex flex-col w-[526.22px] h-fit rounded-[13.33px] border-[1.33px] bg-[#0F172A] relative top-[50px] shadow-[0_0_15px_0px_rgba(255,255,255,0.07)] shadow-[0_25px_50px_-12px_rgba(255,255,255,0.25)] relative right-[60px] top-[100px]">
          <img src="src\assets\Shoe_02.jpg" alt="Shoe_02" className="w-[526.22px] h-[293.33px] object-cover object-center rounded-t-[13.33px]" />
          <div className="flex flex-col w-full h-fit pt-[42.67px] px-[42.67px] gap-[21.33px] text-[#FFFFFF]">
            <div className="flex flex-col w-full h-fit gap-[5.33px]">
              <div className="flex w-full h-fit gap-[10.67px]">
                <p className="w-[440.89px] h-[27px] font-bold text-[24px] w-[440.89px] h-[27px]">Title</p>
              </div>
            </div>
            <p className="w-[440.89px] h-[58px] font-400 text-[18px]">Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.</p>
          </div>
            <div className="flex w-full h-fit p-[42.67px] gap-[21.33px] text-[#FFFFFF]">
            <button className="flex w-full h-fit rounded-[10.67px] border-[2.67px] p-[21.33px] items-center justify-center">
              <div className="w-[32px] h-[32px] relative">
                <svg width="24" height="22" viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[23.96px] h-[21.33px] top-[8.33px] left-[4.04px] absolute">
                  <path d="M9.29198 21.3333C8.58474 21.3333 7.90646 21.0524 7.40637 20.5523C6.90627 20.0522 6.62532 19.3739 6.62532 18.6667C6.62532 17.9594 6.90627 17.2811 7.40637 16.781C7.90646 16.281 8.58474 16 9.29198 16C9.99923 16 10.6775 16.281 11.1776 16.781C11.6777 17.2811 11.9586 17.9594 11.9586 18.6667C11.9586 19.3739 11.6777 20.0522 11.1776 20.5523C10.6775 21.0524 9.99923 21.3333 9.29198 21.3333ZM18.6253 21.3333C17.9181 21.3333 17.2398 21.0524 16.7397 20.5523C16.2396 20.0522 15.9586 19.3739 15.9586 18.6667C15.9586 17.9594 16.2396 17.2811 16.7397 16.781C17.2398 16.281 17.9181 16 18.6253 16C19.3326 16 20.0108 16.281 20.5109 16.781C21.011 17.2811 21.292 17.9594 21.292 18.6667C21.292 19.3739 21.011 20.0522 20.5109 20.5523C20.0108 21.0524 19.3326 21.3333 18.6253 21.3333ZM1.24132 2.564C0.908466 2.55326 0.592838 2.41349 0.361181 2.17424C0.129524 1.93499 0 1.61502 0 1.282C0 0.948975 0.129524 0.629006 0.361181 0.389757C0.592838 0.150507 0.908466 0.0107357 1.24132 0L2.77598 0C3.97865 0 5.01865 0.834667 5.27998 2.008L6.95065 9.53067C7.21198 10.704 8.25198 11.5387 9.45465 11.5387H19.4706L21.3933 3.84533H8.93332C8.6036 3.83029 8.29237 3.68872 8.06436 3.45007C7.83635 3.21142 7.70912 2.89406 7.70912 2.564C7.70912 2.23394 7.83635 1.91658 8.06436 1.67793C8.29237 1.43928 8.6036 1.29771 8.93332 1.28267H21.3933C21.7831 1.28255 22.1678 1.3713 22.5181 1.54218C22.8684 1.71305 23.1752 1.96155 23.4151 2.26878C23.6549 2.57601 23.8216 2.93388 23.9024 3.31519C23.9832 3.69651 23.976 4.09122 23.8813 4.46933L21.9587 12.16C21.82 12.7149 21.4999 13.2076 21.049 13.5596C20.5982 13.9116 20.0426 14.1028 19.4706 14.1027H9.45465C8.28771 14.1028 7.15561 13.705 6.24533 12.9748C5.33505 12.2446 4.70103 11.2258 4.44798 10.0867L2.77598 2.564H1.24132Z" fill="white"/>
                </svg>
              </div>
              <div className="flex w-fit h-fit px-[21.33px]">
                <p className="font-[500px] text-[20px] w-[82px] h-[24px] tracking-[0.4px]">Buy Now</p>
              </div>
            </button>
          </div>
        </div>
        <div className="flex flex-col w-[526.22px] h-fit rounded-[13.33px] border-[1.33px] bg-[#0F172A] relative top-[50px] shadow-[0_0_15px_0px_rgba(255,255,255,0.07)] shadow-[0_25px_50px_-12px_rgba(255,255,255,0.25)] relative right-[60px] top-[100px]">
          <img src="src\assets\Shoe_03.jpg" alt="Shoe_03" className="w-[526.22px] h-[293.33px] object-cover object-center rounded-t-[13.33px]" />
          <div className="flex flex-col w-full h-fit pt-[42.67px] px-[42.67px] gap-[21.33px] text-[#FFFFFF]">
            <div className="flex flex-col w-full h-fit gap-[5.33px]">
              <div className="flex w-full h-fit gap-[10.67px]">
                <p className="w-[440.89px] h-[27px] font-bold text-[24px] w-[440.89px] h-[27px]">Title</p>
              </div>
            </div>
            <p className="w-[440.89px] h-[58px] font-400 text-[18px]">Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.</p>
          </div>
            <div className="flex w-full h-fit p-[42.67px] gap-[21.33px] text-[#FFFFFF]">
            <button className="flex w-full h-fit rounded-[10.67px] border-[2.67px] p-[21.33px] items-center justify-center">
              <div className="w-[32px] h-[32px] relative">
                <svg width="24" height="22" viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[23.96px] h-[21.33px] top-[8.33px] left-[4.04px] absolute">
                  <path d="M9.29198 21.3333C8.58474 21.3333 7.90646 21.0524 7.40637 20.5523C6.90627 20.0522 6.62532 19.3739 6.62532 18.6667C6.62532 17.9594 6.90627 17.2811 7.40637 16.781C7.90646 16.281 8.58474 16 9.29198 16C9.99923 16 10.6775 16.281 11.1776 16.781C11.6777 17.2811 11.9586 17.9594 11.9586 18.6667C11.9586 19.3739 11.6777 20.0522 11.1776 20.5523C10.6775 21.0524 9.99923 21.3333 9.29198 21.3333ZM18.6253 21.3333C17.9181 21.3333 17.2398 21.0524 16.7397 20.5523C16.2396 20.0522 15.9586 19.3739 15.9586 18.6667C15.9586 17.9594 16.2396 17.2811 16.7397 16.781C17.2398 16.281 17.9181 16 18.6253 16C19.3326 16 20.0108 16.281 20.5109 16.781C21.011 17.2811 21.292 17.9594 21.292 18.6667C21.292 19.3739 21.011 20.0522 20.5109 20.5523C20.0108 21.0524 19.3326 21.3333 18.6253 21.3333ZM1.24132 2.564C0.908466 2.55326 0.592838 2.41349 0.361181 2.17424C0.129524 1.93499 0 1.61502 0 1.282C0 0.948975 0.129524 0.629006 0.361181 0.389757C0.592838 0.150507 0.908466 0.0107357 1.24132 0L2.77598 0C3.97865 0 5.01865 0.834667 5.27998 2.008L6.95065 9.53067C7.21198 10.704 8.25198 11.5387 9.45465 11.5387H19.4706L21.3933 3.84533H8.93332C8.6036 3.83029 8.29237 3.68872 8.06436 3.45007C7.83635 3.21142 7.70912 2.89406 7.70912 2.564C7.70912 2.23394 7.83635 1.91658 8.06436 1.67793C8.29237 1.43928 8.6036 1.29771 8.93332 1.28267H21.3933C21.7831 1.28255 22.1678 1.3713 22.5181 1.54218C22.8684 1.71305 23.1752 1.96155 23.4151 2.26878C23.6549 2.57601 23.8216 2.93388 23.9024 3.31519C23.9832 3.69651 23.976 4.09122 23.8813 4.46933L21.9587 12.16C21.82 12.7149 21.4999 13.2076 21.049 13.5596C20.5982 13.9116 20.0426 14.1028 19.4706 14.1027H9.45465C8.28771 14.1028 7.15561 13.705 6.24533 12.9748C5.33505 12.2446 4.70103 11.2258 4.44798 10.0867L2.77598 2.564H1.24132Z" fill="white"/>
                </svg>
              </div>
              <div className="flex w-fit h-fit px-[21.33px]">
                <p className="font-[500px] text-[20px] w-[82px] h-[24px] tracking-[0.4px]">Buy Now</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Collection