"use client";

const Nav = () => {
  return (
    <div className="flex justify-between p-3 lg:px-14 px-0">
      <p className="text-6xl lg:block hidden">Extra</p>
      <div className="flex gap-2 items-center justify-center w-full h-full">
        <img
          src="https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005758/logo-sekolah_xtclgo.png"
          className="w-15 h-15"
          alt=""
        />
        <div className="flex flex-col">
          <p className="lg:text-5xl text-3xl text-nowrap font-semibold drop-shadow-lg text-center">
            Letris Post Times
          </p>
          <p className="text-lg text-center font-medium">
            Tuesday, 25 November 2025
          </p>
        </div>
        <img
          src="https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005757/logo-kelas_sm9xm7.png"
          className="w-20"
          alt=""
        />
      </div>
      <p className="text-6xl lg:block hidden">Extra</p>
    </div>
  );
};

export default Nav;
