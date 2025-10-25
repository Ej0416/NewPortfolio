import NavItems from './NavItems';

export default function Navbar() {
    return (
        <header className="flex items-center justify-between border border-white">
            <div>Elnes Jan</div>
            <NavItems />
        </header>
    );
}
