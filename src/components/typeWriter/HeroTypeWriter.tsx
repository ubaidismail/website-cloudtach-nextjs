import Typewriter from 'typewriter-effect';

const TypewriterComponent = () => {
    return (
      <div className="card word-run">
        <div className="loader">
          <p className="text-center text-[32px] xl:text-left xl:text-[82px] mt-[0] font-bold text-black lexend-giga">
            We Make
          </p>
          <div className="text-center xl:text-left">
            <span className="text-[32px] xl:text-[82px] font-bold  lexend-giga">
              <Typewriter
                options={{
                  strings: [
                    'Web Apps',
                    'Mobile Apps',
                    'SaaS Prods.',
                    'Enterprise Solution',
                    'Custom Software',
                    'API Development'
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
    );
  };
  
  export default TypewriterComponent;