import avatar from '../../assets/avataaars.svg'

export default function Home() {
  return (
    <>
      <div className="home pt-5">
        <div className="container home d-flex flex-column justify-content-center align-items-center ">
          <div className="d-flex justify-content-center align-items-center text-white"></div>
          <div className="text-center">
            <img src={avatar} alt="Home" className='mb-3' />
          </div>
          <div className="text-center text-white mb-5 pt-4">
            <h1 className="mb-3 fw-bold">START FRAMEWORK</h1>
            <div className="d-flex align-items-center justify-content-center mb-3">
              <div className=" line me-3 bg-white" ></div>
              <i className="fa-solid fa-star mx-2"></i>
              <div className=" line ms-3 bg-white" ></div>
            </div>
            <div className="text-center mb-3">
              <p >Graphic Artist - Web Designer - Illustrator</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}