'use client';

import { useState } from 'react';

export default function NavItems() {
    const [open, setOPen] = useState(false);
    return (
        <nav
            onMouseEnter={() => setOPen(true)}
            onMouseLeave={async () => {
                await new Promise((res) => setTimeout(res, 1500));
                setOPen(false);
            }}
        >
            <ul
                className={`flex items-center gap-5 ${
                    open ? 'text-accent' : 'text-foreground'
                }`}
            >
                <li>
                    <p>test</p>
                </li>
                <li>
                    <p>test</p>
                </li>
                <li>
                    <p>test</p>
                </li>
            </ul>
        </nav>
    );
}
