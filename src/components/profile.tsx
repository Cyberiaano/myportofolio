import type { FC } from 'react';
import profile from './hola.jpeg'
const Profile: FC = () => {
  return (
    <>
    {/* Profile Section */}
      <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden shadow-xl border-4 border-gray-200">
        <img
          src={profile}
          alt="Profile"
          className="w-full h-full object-cover object-center transition-transform duration-300 ease-in-out hover:scale-105"
        />
      </div>

      <h2 className="mt-6 text-4xl  ">
        Monir Riane
      </h2>
      <p className="mt-2 text-lg text-gray-600">AI Engineer</p>
      <p>Tel: +212 6 61 23 45 67</p>
      <p>Email: rianmounir04@gmail.com</p>
      <p className="mt-4 max-w-3xl text-gray-600 leading-relaxed text-sm sm:text-base md:text-lg text-center">
        I build accessible, pixel-perfect digital experiences for the web.I build accessible, pixel-perfect digital experiences.
      </p>
    </>
  );
}

export default Profile;
