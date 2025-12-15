export default function Footer() {
  return (<>
    <footer className=" text-white  ">
      <div className="container">
        <div className="row g-5 py-5">
          {/* Location Section */}
          <div className="col-md-4 mb-4 text-center ">
            <h3>LOCATION</h3>
            <p style={{ fontSize: '16px' }}>
              2215 John Daniel Drive
              <br />
              Clark, MO 65243
            </p>
          </div>

          {/* Around The Web Section */}
          <div className="col-md-4 mb-4 text-center">
            <h3>AROUND THE WEB</h3>
            <div>
              <a
                href="#facebook"
                className="text-white me-3"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: '2px solid #ffffff',
                  textDecoration: 'none',
                }}
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="#twitter"
                className="text-white me-3"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: '2px solid #ffffff',
                  textDecoration: 'none',
                }}
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="#linkedin"
                className="text-white me-3"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: '2px solid #ffffff',
                  textDecoration: 'none',
                }}
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a
                href="#github"
                className="text-white"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: '2px solid #ffffff',
                  textDecoration: 'none',
                }}
              >
                <i class="fa-solid fa-globe"></i>
              </a>
            </div>
          </div>

          {/* About Freelancer Section */}
          <div className=" col-md-4 mb-4 text-center">
            <h3>ABOUT FREELANCER</h3>
            <p style={{ fontSize: '16px' }}>
              Freelance is a free to use, licensed Bootstrap theme created by
              Route
            </p>
          </div>
        </div>
      </div>


    </footer>
    {/* Copyright Section */}
    <div className="Copyright w-100 py-4 text-white">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <p className="mb-0">Copyright © Your Website 2021</p>
          </div>
        </div>
      </div>
    </div>
  </>
  )
}