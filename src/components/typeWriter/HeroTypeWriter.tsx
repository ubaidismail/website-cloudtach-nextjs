import Typewriter from 'typewriter-effect';

const TypewriterComponent = () => {
    return (
      <>
      <div className="card text-center word-run hidden sm:block md:block lg:block xl:block">
        <div className="loader ">
          <h1 className="text-center text-[32px] xl:text-[52px] mt-[0] font-bold text-black lexend-giga">
            We build <span className='text-[#3991ff] font-bold'>AI Automations</span> and  <span className='text-[#3991ff] font-bold'>SaaS products</span> for founders, startups and coaches.
          </h1>
         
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