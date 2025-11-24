"use client";

import { TypeAnimation } from "react-type-animation";

const InfoKiri = () => {
  return (
    <div className="lg:w-[60%] w-full h-full">
      <div className="p-5">
        <div className="bg-gray-300/85 backdrop-filter backdrop-blur p-2">
          <TypeAnimation
            sequence={[
              "SELAMAT HARI GURU",
              2000,
              "SELAMAT PAK DICKY",
              5000,
              "TRAKTIR YAAA",
              1000,
            ]}
            wrapper="h1"
            speed={5}
            className="lg:text-6xl text-4xl font-bold text-center"
            repeat={Infinity}
          />
        </div>
        <div className="bg-gray-300/85 backdrop-filter backdrop-blur flex lg:flex-row flex-col mt-10 p-2 gap-4">
          <div className="lg:w-1/2 flex flex-col gap-3">
            <p className="">
              Hari guru adalah hari nasional Indonesia yang merayakan jasa yang
              telah diberikan guru kepada muridnya, yang dilaksanakan pada
              tanggal 25 November.
            </p>
            <p>
              Hari guru adalah hari simbolis yang digunakan sebagai perayaan
              atau guru yang mengintrospeksi diri sendiri.
            </p>

            <p>
              Contoh yang saya berikan adalah di SMK Letris Indonesia 2, Kelas X
              PPLG 2 dengan wali kelasnya bernama pak dicky.
            </p>
            <p>
              Dalam rangka memperingati Hari Guru Nasional, siswa kelas X PPLG 2
              mengadakan perayaan sederhana namun penuh rasa kekeluargaan pada
              Senin pagi. Acara ini dipimpin oleh wali kelas mereka, Pak Dicky,
              sosok guru yang dikenal berwibawa layaknya orang tua sendiri,
              namun tetap memiliki jiwa muda dan selera humor yang membuat
              suasana belajar selalu hidup.
            </p>
            <p>
              Acara dimulai dengan sambutan dari ketua kelas yang menyampaikan
              rasa terima kasih kepada Pak Dicky atas dedikasi dan bimbingan
              yang telah diberikan. Para siswa mengakui bahwa meskipun tergolong
              masih muda, Pak Dicky mampu menjadi panutan yang membuat mereka
              merasa aman, didengar, dan dihargai.
            </p>
            <p>
              Tak hanya berwibawa, Pak Dicky dikenal sering melontarkan jokes
              ala anak muda yang membuat kelas menjadi lebih santai dan nyaman.
              Perpaduan antara kedisiplinan dan keceriaan itulah yang membuat
              sosok beliau begitu dekat di hati siswa.
            </p>
          </div>
          <div className="lg:w-1/2 flex flex-col gap-3">
            <p className="">
              Dalam sambutannya, Pak Dicky mengungkapkan rasa bangganya kepada X
              PPLG 2. “Bisa melihat kalian belajar, berproses, dan berkembang
              setiap hari adalah hadiah terbesar bagi seorang guru,” ujarnya
              dengan senyum haru.
            </p>
            <p>
              Acara kemudian dilanjutkan dengan pemberian hadiah sederhana,
              pemotongan kue, hingga sesi foto bersama. Suasana kelas dipenuhi
              tawa, tepuk tangan, dan rasa syukur atas momen istimewa yang hanya
              terjadi sekali dalam setahun ini.
            </p>
            <p>
              Melalui perayaan ini, siswa X PPLG 2 berharap hubungan hangat
              antara guru dan siswa dapat terus terjalin, membawa semangat baru
              dalam perjalanan mereka menuntut ilmu di semester mendatang.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoKiri;
