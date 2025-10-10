import Typewriter from 'typewriter-effect';

const TypewriterComponent = () => {
    return (
      <>
      <div className="card word-run hidden sm:block md:block lg:block xl:block">
        <div className="loader ">
          <h1 className="text-center text-[72px] xl:text-left xl:text-[82px] mt-[0] font-bold text-black lexend-giga">
            We Build
          </h1>
          <div className="text-center xl:text-left">
            <span className="text-[72px] xl:text-[82px] font-bold  lexend-giga">
              <Typewriter
                options={{
                  strings: [
                    'Web Apps',
                    'Mobile Apps',
                    'SaaS Prods.',
                    'Enterprise Solutions',
                    'Custom Softwares',
                    'APIs'
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 75,
                  deleteSpeed: 50,
                //   pauseFor: 2000,
                }}
              />
            </span>
          </div>
        </div>
      </div>

      <div className="card word-run-sm block sm:hidden md:hidden lg:hidden xl:hidden">

          <h1 className="text-center text-[32px] xl:text-left xl:text-[82px] mt-[0] font-bold text-black lexend-giga">
            We Build <span className='text-[#3991ff] block font-bold lexend-giga'>Digital Products</span>
          </h1>

      </div>
      </>
    );
  };
  
  export default TypewriterComponent;