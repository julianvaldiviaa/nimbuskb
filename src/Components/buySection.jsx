import { Link } from 'react-router-dom'

const BuySection = () => {
  return (
    <section className="w-full my-25">
        <h3 className="text-center text-2xl lg:text-3xl capitalize tracking-tighter google-sans text-gray-600">experience peak performance</h3>
        <h2 className="roboto-flex-for-title text-center uppercase text-4xl lg:text-9xl font-bold tracking-tighter lg:m-4">order yours now</h2>
        <div className="flex justify-center">
            <Link to="/buy" className='roboto-flex-for-title uppercase text-4xl lg:text-7xl text-gray-900 tracking-tighter bg-blue-500 px-15 lg:px-65 py-5 lg:py-10 rounded-full border-8 border-black font-extrabold transition-all duration-300 hover:scale-110 hover:translate-y-[-20px] hover:tracking-wider'>buy vapor75
            </Link>
        </div>
        <h3 className="text-center google-sans text-lg mx-20 lg:mx-0 lg:text-xl tracking-tighter capitalize font-bold text-gray-600 mt-15">Free worldwide shipping • 30-day guarantee • 2-year warranty</h3>
        <p className="text-center google-sans text-sm  lg:text-lg tracking-tight text-gray-600 font-medium">Join 10,000+ satisfied customers worldwide</p>
    </section>
  );
};

export default BuySection;
