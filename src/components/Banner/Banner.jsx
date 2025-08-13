import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";
import images from "../../assets";
import { popUpActions } from "../../store/popUpSlice";
import { Navbar, SubNav } from "../index";
import MobileNavbar from "../MobileNavbar/MobileNavbar";

// <---------------The parent component is index.jsx/Homepage + teacher-info.jsx + staff-info.jsx + about-us.jsx + contact.jsx---------------------->

const Banner = ({ path, navPath, subPath, setShowModal, paddingAlter }) => {
  const dispatch = useDispatch();

  const handleShowModal = () => {
    dispatch(popUpActions.togglePopUp());
  };

  return (
    <div className="bg-primary  w-full">
      <div className="lg:w-4/5 w-full mx-auto relative overflow-hidden">
        <SubNav subPath={subPath} />
        <Navbar navPath={navPath} setShowModal={setShowModal} />
        <MobileNavbar />

        {/* Conditionally setting the height of the banner for Homepage and also for other pages */}

        <div
          className={`flex   justify-center  xl:justify-between items-center`}
        >
          <div className="text-white  text-center lg:text-left w-full md:w-3/4 lg:w-1/2">
            <div>
              <h1 className="lg:text-5xl text-3xl font-bold xl:text-7xl lg:mb-7 mb-4 mt-7 font-bangla">
                হাট মাধনগর উচ্চ বিদ্যালয়
              </h1>
              <p className=" mx-2 md:mx-auto lg:mx-0 lg:leading-[30px] xl:leading-[40px] xl:text-2xl font-bangla">
                যে কথাকে কাজে লাগাতে চাও, তাকে কাজে লাগানোর কথা চিন্তা করার আগে
                ভাবো, তুমি কি সেই কথার জাদুতে আচ্ছন্ন হয়ে গেছ কিনা তুমি যদি
                নিশ্চিত হও যে, তুমি কোনো মোহাচ্ছাদিত আবহে যে কথাকে কাজে লাগাতে
                চাও, তাকে কাজে লাগানোর কথা চিন্তা করার আগে ভাবো, তুমি কি সেই
                কথার জাদুতে আচ্ছন্ন হয়ে গেছ কিনা তুমি যদি নিশ্চিত হও যে, তুমি
                কোনো মোহাচ্ছাদিত আবহে
              </p>

              <div className="space-x-3 mb-8 lg:mt-7 mt-5 xl:text-2xl">
                <button
                  className="px-7 py-2 lg:px-8 lg:py-2 xl:px-16 xl:py-4 rounded outline-none bg-yellow"
                  onClick={handleShowModal}
                >
                  Log in
                </button>
                <Link
                  className=" hover:border-b transition-all duration-300"
                  href="/"
                >
                  Learn more
                </Link>
              </div>
            </div>
          </div>
          <div className="w-1/2 hidden  -mb-6 lg:flex lg:justify-end">
            <Image
              className="w-full"
              src={images.headerImage}
              alt="female-student-holding-books"
              objectFit="cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
