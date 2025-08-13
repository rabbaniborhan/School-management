import Image from "next/image";
import Link from "next/link";
import images from "../../assets";
import {
  Facebook,
  Instagram,
  Telephone,
  Twitter,
  Youtube,
} from "../../constants/icons";

// <---------------The parent component is Banner.jsx---------------------->

const SubNav = ({ subPath }) => {
  return (
    <div
      // <--------------------Dynamically changing the background color of the subnav as per the path got form the props-------------------->
      className={`lg:flex hidden justify-between items-center w-full  ${
        !subPath ? "bg-primary px-40" : "py-0"
      }`}
    >
      <div className="flex justify-between items-center">
        <Link href="/">
          <Image src={images.logo} width={150} />
        </Link>
      </div>
      <div className="flex justify-between items-center gap-5">
        <Link href="/">
          <Image src={images.playStore} width={120} />
        </Link>
        <div className="flex justify-around items-center gap-5">
          <span className="flex justify-center items-center text-white font-semibold text-md gap-1">
            <Telephone className="text-white" /> 01704267876
          </span>
          <span className="flex justify-center items-center text-white font-semibold text-md gap-1">
            <Telephone className="text-white" /> 01568181033
          </span>
        </div>
        <div className="flex justify-center items-center gap-2">
          <span className="flex justify-center items-center bg-white p-1.5 rounded-full">
            <Link href="https://www.facebook.com/valobasaamar.valobasa.77">
              <Facebook className="text-base text-primary-color" />
            </Link>
          </span>
          <span className="flex justify-center items-center bg-white p-1.5 rounded-full">
            <Link href="https://www.instagram.com/brborhan70/">
              <Instagram className="text-base text-primary-color" />
            </Link>
          </span>
          <span className="flex justify-center items-center bg-white p-1.5 rounded-full">
            <Link href="https://x.com/BRborhan70">
              <Twitter className="text-base text-primary-color" />
            </Link>
          </span>
          <span className="flex justify-center items-center bg-white p-1.5 rounded-full">
            <Link href="/">
              <Youtube className="text-base text-primary-color" />
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default SubNav;
