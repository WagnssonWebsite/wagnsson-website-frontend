import Link from "next/link"
import Image from "next/image"

export default function Header() {
  return (
    <div className="flex flex-row items-center justify-between gap-12 p-4 border-b border-gray-300">
      <h1 className="text-2xl">wagnsson.</h1>
      <nav className="flex flex-row gap-4">
        <Link href="" className="">Home</Link>
        <Link href="" className="">The Team</Link>
        <Link href="" className="">History</Link>
        <Link href="" className="">News</Link>
        <Link href="" className="">Contact Us</Link>
      </nav>
      <div className="flex flex-row gap-4">
        <Link href="">
          <Image
            src="/icons/tiktok.png"
            alt="TikTok icon"
            width={20}
            height={20}
          />
        </Link>

        <Link href="">
          <Image
            src="/icons/instagram.png"
            alt="Instagram icon"
            width={20}
            height={20}
          />
        </Link>

        <Link href="">
          <Image
            src="/icons/facebook.png"
            alt="Facebook icon"
            width={20}
            height={20}
          />
        </Link>
      </div>
    </div>
  )
}