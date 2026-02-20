import React from 'react';

export default function Footer() {
    return (
        <footer className="w-full text-center py-6 mt-auto opacity-60 hover:opacity-100 transition-opacity duration-500">
            <div className="flex flex-col items-center gap-2">
                <p
                    className="text-[0.65rem] uppercase tracking-[0.2em]"
                    style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-secondary)' }}
                >
                    &copy; FuturiX 2K26 • FUN COLLAGE
                </p>

                <p
                    className="text-[0.6rem] uppercase tracking-widest font-semibold"
                    style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
                >
                    Crafted by <span className="footer-brand font-bold">Antigravity</span>
                </p>
            </div>
        </footer>
    );
}
