export default function Contact() {
  return (
<>   
     <div className="bg-white " >
      <div className="contact-header ">
        <h2>conatct section</h2>
        <div className="contact-header-divider">
          <div className="line"></div>
          <i className="fa-solid fa-star"></i>
          <div className="line"></div>
        </div>
      </div>

    <div className="contact-container">
     

      <div className="container">
        <form className="contact-form" >
             <div className="form-floating mb-3">
            <input type="text"  className=" shadow-none inputs form-control border-0 border-bottom rounded-0 " id="username" placeholder="User Name"/>
            <label htmlFor="username">User Name</label>
           
        </div>
             <div className="form-floating mb-3">
            <input type="text"  className="shadow-none  inputs form-control border-0 border-bottom rounded-0 " id="userage" placeholder="User Age"/>
            <label htmlFor="userage">User Age</label>
           
        </div>
             <div className="form-floating mb-3">
            <input type="text"  className="shadow-none  inputs form-control border-0 border-bottom rounded-0 " id="useremail" placeholder="User Email"/>
            <label htmlFor="useremail">User Email</label>
           
        </div>
             <div className="form-floating mb-3">
            <input type="text"  className="shadow-none  inputs form-control border-0 border-bottom rounded-0 " id="userpassword" placeholder="User Password"/>
            <label htmlFor="userpassword">User Password</label>
           
        </div>

        {/* Submit Button */}
        <button type="submit" className="Btn">
          send Message
        </button>
      </form>
      </div>
    </div>
     </div>
    </>
  )
}