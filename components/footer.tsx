import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#57401d] text-[#fff8e4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-[#ebb82b] mb-4">StreamLine</h3>
            <p className="text-[#fff8e4] opacity-90 mb-6 max-w-md">
              Empowering businesses worldwide with intelligent automation and streamlined operations. Transform your
              workflow today.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-[#fff8e4] hover:text-[#ebb82b] transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-[#fff8e4] hover:text-[#ebb82b] transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-[#fff8e4] hover:text-[#ebb82b] transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="#" className="text-[#fff8e4] hover:text-[#ebb82b] transition-colors">
                <Instagram size={24} />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-[#ebb82b] mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-[#ebb82b] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#ebb82b] transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#ebb82b] transition-colors">
                  Integrations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#ebb82b] transition-colors">
                  API
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-[#ebb82b] mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-[#ebb82b] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#ebb82b] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#ebb82b] transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#ebb82b] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#131007] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#fff8e4] opacity-75">© 2025 StreamLine. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-[#fff8e4] opacity-75 hover:opacity-100 transition-opacity">
              Privacy Policy
            </a>
            <a href="#" className="text-[#fff8e4] opacity-75 hover:opacity-100 transition-opacity">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
