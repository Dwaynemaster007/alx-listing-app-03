import Link from "next/link";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold">ALX Listing App</h1>
      <p className="mt-3 max-w-xl text-gray-600">
        This milestone builds the booking page: a contact and payment form, an order summary and the cancellation policy.
      </p>
      <Link href="/booking" className="mt-6 rounded-md bg-green-500 px-6 py-3 font-semibold text-white hover:bg-green-600">
        Go to the booking page
      </Link>
    </div>
  );
};

export default Home;
