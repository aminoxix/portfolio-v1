import Image from "next/image";
import Link from "next/link";

import SharedBar from "../atoms/shared-bar";

const Navbar = () => {
  return (
    <div>
      <SharedBar containerClassName="md:w-[200px] w-[190px]">
        <Link
          target="_blank"
          href={"https://github.com/aminoxix"}
          className="flex items-center gap-3 px-2 md:px-1"
        >
          <Image
            loading="eager"
            className="h-[30px] w-[30px] shrink-0 cursor-pointer rounded-full md:h-[38px] md:w-[38px]"
            src={"/images/anshumaan.png"}
            alt="anshumaan_picture"
            height={38}
            width={38}
            sizes="(min-width: 768px) 38px, 30px"
          />
          <p className="text-2xl font-semibold">aminoxix</p>
        </Link>
      </SharedBar>
    </div>
  );
};

export default Navbar;
