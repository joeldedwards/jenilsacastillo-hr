import { useState } from "react";
import { Dialog, DialogPanel } from '@headlessui/react'
import logo from "../assets/logo.webp";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { LiaTimesSolid } from "react-icons/lia";

const navigation = [
  { name: 'Home', href: '/#Home' },
  { name: 'About', href: '#About' },
  { name: 'Services', href: '#Services' },
]

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="w-full absolute top-0 left-0 right-0 z-50 flex items-center justify-between py-4 px-6 lg:px-[60px]">
      <div className="flex w-full items-center justify-between lg:justify-start">
        <div className="logo flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--color-theme)]">
          <img className="w-7 h-auto" src={logo} alt="Jenilsa Castillo" />
        </div>
        <nav className="gap-8 ml-10 font-medium hidden md:flex">
          {navigation.map((item) => (
            <a key={item.name} href={item.href} className="hover:text-theme-dark">
              {item.name}
            </a>
          ))}
        </nav>
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center p-2.5 bg-transparent"
            aria-label="Open menu"
          ><HiOutlineMenuAlt3 className="text-2xl" />
          </button>
        </div>
      </div>
      <a href="/contact" className="btn hidden">Contact</a>
      <Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        transition
        className="fixed z-50 inset-0 flex w-screen items-center justify-center bg-black/30 p-4 transition duration-300 ease-out data-closed:opacity-0"
      >
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-end w-full">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
            >
              <span className="sr-only">Close menu</span>
              <LiaTimesSolid className="text-2xl" />
            </button>
          </div>
          <div className="mt-6 flow-root h-screen">
            <div className="space-y-2 py-6 flex-1 flex-col h-full flex-nowrap justify-center items-center text-center text-lg font-medium">
              {navigation.map((item) => (
                <a key={item.name} href={item.href} className="w-full flex hover:text-theme-dark mb-6">
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}

export default Header