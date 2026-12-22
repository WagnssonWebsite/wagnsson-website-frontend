import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex flex-col md:flex-row items-center justify-between gap-12 p-4 border-t border-gray-300">
      <div>
        <h3>wangsson.</h3>
        <p>Management for athletes since 1969.</p>
      </div>
      <div>
        <h4 className="">Contact</h4>
        <p>Adolf Fredriks Kyrkogata 13</p>
        <p>111 37 Stockholm</p>
        <p>+46 8 555 123 45</p>
        <p><a href="mailto">info@wagnsson.com</a></p>
      </div>
      <div>
        
      </div>
    </footer>
  )
}