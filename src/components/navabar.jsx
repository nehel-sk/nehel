import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import './navbar.css'

const LINKS = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    // { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
];

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false)
    const lastY = useRef(0)
    const ignoreScroll = useRef(false); // true while a link click is scrolling the page
    const ignoreTimer = useRef(null);

    const releaseLater = () => {
        clearTimeout(ignoreTimer.current);
        ignoreTimer.current = setTimeout(() => {
            ignoreScroll.current = false;
            lastY.current = window.scrollY; // start fresh from the new position
        }, 150);
    };

    const handleLinkClick = () => {
        setOpen(false);
        setHidden(false);
        ignoreScroll.current = true;
        releaseLater();
    };



    useEffect(()=>{
        let ticking = false;

        const update =()=>{
            ticking = false;
            if (ignoreScroll.current) {
                releaseLater();
                return;
            }
            const y = window.scrollY
            const diff = y - lastY.current

            if(y <= 80){
                setHidden(false)
                lastY.current = y
            }
            else if(Math.abs(diff) > 8){
                setHidden(diff > 0)
                lastY.current = y
            }
        }

        const onScroll = ()=>{
            if(!ticking){
                requestAnimationFrame(update)
                ticking = true
            }
        }
        window.addEventListener("scroll", onScroll, {passive: true});
        return() => {
            window.removeEventListener("scroll",onScroll);
            clearTimeout(ignoreTimer.current);
        }
    },[])

    // Close the menu on Escape, or when the screen grows back to desktop size
    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        const onResize = () => window.innerWidth > 900 && setOpen(false);
        window.addEventListener("keydown", onKey);
        window.addEventListener("resize", onResize);
        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("resize", onResize);
        };
    }, []);

    const close = () => setOpen(false);

    return (
        <div className={`nav-container ${hidden && !open? "nav-hidden":""} `}>
            <nav className={`navbar ${open ? "open" : ""}`}>
                <a href="#" className="nav-logo" onClick={close}>
                    NSY<span>.</span>
                </a>

                <div className="nav-links" id="nav-menu">
                    {LINKS.map((link) => (
                        <a key={link.href} href={link.href} onClick={handleLinkClick}>
                            {link.label}
                        </a>
                    ))}
                    <a href="#contact" className="nav-contact" onClick={handleLinkClick}>
                        Let's Talk
                    </a>
                </div>

                <button
                    className="nav-toggle"
                    onClick={() => setOpen(!open)}
                    aria-expanded={open}
                    aria-controls="nav-menu"
                    aria-label={open ? "Close menu" : "Open menu"}
                >
                    {open ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>
        </div>
    );
};

export default Navbar;