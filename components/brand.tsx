import Image from "next/image";
import logo from "../public/images/logo.jpeg";

export function Brand() {
  return (
    <a className="brand" href="#inicio">
      <Image src={logo} alt="" width={78} height={52} />
      <span><strong>LTB360</strong><span>Engenharia</span></span>
    </a>
  );
}
