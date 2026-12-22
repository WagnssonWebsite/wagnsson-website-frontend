import Link from "next/link"
import Image from "next/image"

export default function Header() {
  return (
    <div className="flex flex-row items-center justify-between gap-12 p-4 border-b border-gray-300">
      <h1 className="text-2xl">wagnsson.</h1>
      <nav className="flex flex-row gap-4">
        <Link href="" className="hover:text-blue-600 hover:scale-110 transition-transform">Home</Link>
        <Link href="" className="hover:text-blue-600 hover:scale-110 transition-transform">The Team</Link>
        <Link href="" className="hover:text-blue-600 hover:scale-110 transition-transform">History</Link>
        <Link href="" className="hover:text-blue-600 hover:scale-110 transition-transform">News</Link>
        <Link href="" className="hover:text-blue-600 hover:scale-110 transition-transform">Contact Us</Link>
      </nav>

      <div className="flex flex-row gap-4">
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

      <div className="flex flex-row gap-2">
        <Image
          className="hover:cursor-pointer"
          src="/icons/flag-UK.png"
          alt="Englissh language icon"
          width={20}
          height={20}
        />

        <Image
          className="hover:cursor-pointer"
          src="/icons/flag-SV.png"
          alt="Swedish language icon"
          width={20}
          height={20}
        />
      </div>
    </div>
  )
}