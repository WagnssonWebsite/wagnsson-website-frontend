import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="flex flex-col md:flex-row items-center justify-between gap-12 p-8 border-t border-gray-300">
      <div className="flex flex-col gap-6">
        <div>
          <h3 className="text-xl">wangsson.</h3>
          <p className="text-xs">Management for athletes since 1969.</p>
        </div>

        <div>
          <h4 className="text-sm uppercase">Follow us</h4>
          <div className="flex flex-row gap-2">
            <Link href="">
              <Image 
                className="hover:scale-125 transition-transform duration-300"
                src="/icons/tiktok.png"
                alt="TikTok icon"
                width={25}
                height={25}
              />
            </Link>

            <Link href="">
              <Image 
                className="hover:scale-125 transition-transform duration-300"
                src="/icons/instagram.png"
                alt="Instagram icon"
                width={25}
                height={25}
              />
            </Link>

            <Link href="">
              <Image
                className="hover:scale-125 transition-transform duration-300"
                src="/icons/facebook.png"
                alt="Facebook icon"
                width={25}
                height={25}
              />
            </Link>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm uppercase">Contact</h4>
        <p>Adolf Fredriks Kyrkogata 13</p>
        <p>111 37 Stockholm</p>
        <p>+46 (0) 8-21 54 40</p>
        <p className="hover:text-blue-600 hover:underline"><a href="mailto">info@wagnsson.com</a></p>
      </div>

      <div>
        <h4 className="text-sm uppercase">Pages</h4>
        <nav className="flex flex-col">
          <Link href="" className="hover:text-blue-600">Home</Link>
          <Link href="" className="hover:text-blue-600">The Team</Link>
          <Link href="" className="hover:text-blue-600">History</Link>
          <Link href="" className="hover:text-blue-600">News</Link>
          <Link href="" className="hover:text-blue-600">Contact Us</Link>
        </nav>
      </div>
    </footer>
  )
}