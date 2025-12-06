function Navbar(){

return( <header className="w-full  h-fit text-[#78350F] flex items-center justify-between py-[32px] px-[106.67px]">
      <h1 className=" font-bold  size-[42.67px] h-[47px] w-[136px]">Collers</h1>
      <div className="flex w-fit h-fit gap-[21.33px]">
        <a className="w-fit h-[64px] py-[16px] px-[10.67px] flex gap-[10.67px]">Product</a>
        <a className="w-fit h-[64px] py-[16px] px-[10.67px] flex gap-[10.67px]">Solutions</a>
        <a className="w-fit h-[64px] py-[16px] px-[10.67px] flex gap-[10.67px]">Pricing</a>
        <a className="w-fit h-[64px] py-[16px] px-[10.67px] flex gap-[10.67px]">Resources</a>
        <a className="w-fit h-[64px] py-[16px] px-[10.67px] flex gap-[10.67px]">Log In</a>
        <button className="flex w-fit h-fit rounded-[10.67px] border-[2.67px] p-[16px]">Sign up now</button>
      </div>
    </header>)
}
export default Navbar