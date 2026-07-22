export const RightCContent = (props) => {
    return(
        <>
         <div className="absolute top-0 left-0 p-10 h-full w-full flex flex-col justify-between">

<h2 className="bg-white rounded-full h-10 w-10 p-1 text-2xl font-semibold text-center">
    {props.id+1}
    </h2>

<div className="flex flex-col justify-between h-55">

  <p className=" text-shadow-2xs text-xl leading-normal text-white">
    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cupiditate
    dolore reiciendis placeat.
  </p>

  <div className="flex justify-between ">
    <button style={{backgroundColor:props.color}} className=" text-white px-5 py-2 font-medium rounded-full border-none">
        {props.button}
        </button>
    <button style={{backgroundColor:props.color}} className=" text-white px-5 py-2 font-medium rounded-full border-none"><i class="ri-arrow-right-line"></i></button>
  </div>

</div>

</div>
        </>
    )
}