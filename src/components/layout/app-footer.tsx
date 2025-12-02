import { Link } from "@tanstack/react-router"
import { BRAND } from "@/config/brand"
import { BrandWordmark } from "../brand/BrandWordmark"
import { FaEnvelope, FaGithub } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import { FaInstagram } from 'react-icons/fa';
import { AiOutlineCopyright } from 'react-icons/ai';
import { FaLinkedinIn } from 'react-icons/fa';
export function AppFooter() {
    const year = new Date().getFullYear()

    return (
        <footer className=" border-t border-border bg-card text-card-foreground z-20 relative">
            <div className="mx-auto w-full max-w-6xl px-4 py-8">
                
                    <div className="mt-2 flex justify-around text-xs text-muted-foreground md:flex-row">
                     
                            <div className="flex flex-row gap-2">
                                <div className="flex flex-row gap-2">
                                    <span> <AiOutlineCopyright /> </span>
                                    <span> {year}  </span>
                                    <span> {BRAND.name}</span>
                                </div>
                                <div className="flex gap-4">
                                    <a href="#" className="hover:text-foreground">Datenschutz</a>
                                    <a href="#" className="hover:text-foreground">Nutzungsbedingungen</a>
                                    <a href="#" className="hover:text-foreground">Cookies</a>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <a href="#" className="hover:text-foreground">Team</a>
                                <a href="#" className="hover:text-foreground">Kontakt</a>
                                <a href="#" className="hover:text-foreground">Impressum</a>
                            </div>
                            <div className="flex gap-6 items-center">
                                <a href="#" aria-label="GitHub"
                                    className="inline-flex h-3 w-3 items-center justify-center rounded-full hover:bg-muted focus-visible:ring-2 ring-brand">
                                    <FaGithub className="h-5 w-5" />
                                </a>
                                <a href="#" aria-label="Linkedin"
                                    className="inline-flex h-3 w-3 items-center justify-center rounded-full hover:bg-muted focus-visible:ring-2 ring-brand">
                                    <FaLinkedinIn className="h-5 w-5" />
                                </a>
                                <a href="#" aria-label="X"
                                    className="inline-flex h-3 w-3 items-center justify-center rounded-full hover:bg-muted focus-visible:ring-2 ring-brand">
                                    <FaXTwitter className="h-5 w-5" />
                                </a>
                                <a href="#" aria-label="E-Mail"
                                    className="inline-flex h-3 w-3 items-center justify-center rounded-full hover:bg-muted focus-visible:ring-2 ring-brand">
                                    <FaEnvelope className="h-5 w-5" />
                                </a>
                                <a href="#" aria-label="Instagram"
                                    className="inline-flex h-3 w-3 items-center justify-center rounded-full hover:bg-muted focus-visible:ring-2 ring-brand">
                                    <FaInstagram className="h-5 w-5" />
                                </a>
                            </div>

                    </div>
            </div>
        </footer>
    )
}