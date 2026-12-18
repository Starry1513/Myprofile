const AboutMe = () => {
  return (
    <>
      
        
          <div className="bubble-sidebar">
            <img
              className="bounce-anim pixel"
              src="/assets/images/icons/mewo_cloud.png"
              alt="a cat sitting on a cloud"
              width="100%"
            />
          </div>

          <div className="bubble-main">
            <header className="right-hand-content">
              <h1>about me?</h1>
            </header>

            <div id="content" className="right-hand-content">
              <p>Hi, my name is Zhuolin Li! (him/they)</p>
              <p>
                I'm a second year at UNSW, currently doing a degree in advanced
                computer science (exchange in ETH Zurich!).
              </p>
              <p>Here are some places you can find me:</p>
            </div>

            <div id="bubble-links">
              <a
                href="https://github.com/Suzuran555"
                target="_blank"
                rel="noreferrer"
                className="icon-links"
                aria-label="my github page"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <path
                    className="github-icon"
                    d="M5 2h4v2H7v2H5V2Zm0 10H3V6h2v6Zm2 2H5v-2h2v2Zm2 2v-2H7v2H3v-2H1v2h2v2h4v4h2v-4h2v-2H9Zm0 0v2H7v-2h2Zm6-12v2H9V4h6Zm4 2h-2V4h-2V2h4v4Zm0 6V6h2v6h-2Zm-2 2v-2h2v2h-2Zm-2 2v-2h2v2h-2Zm0 2h-2v-2h2v2Zm0 0h2v4h-2v-4Z"
                  />
                </svg>
              </a>

              <div className="icon-links tooltip">
                <svg
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 2h18v16H6v2H4v-2h2v-2h14V4H4v18H2V2h2zm5 7H7v2h2V9zm2 0h2v2h-2V9zm6 0h-2v2h2V9z" />
                </svg>
                <span className="tt-text">discord username: hahaha00027</span>
              </div>

              <a
                href="mizuki18922196859@gmail.com"
                className="icon-links"
                aria-label="send me an email"
              >
                <svg
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 4H2v16h20V4zM4 18V6h16v12H4zM8 8H6v2h2v2h2v2h4v-2h2v-2h2V8h-2v2h-2v2h-4v-2H8V8z" />
                </svg>
              </a>
            </div>
          </div>
    </>
  );
};

export default AboutMe;
