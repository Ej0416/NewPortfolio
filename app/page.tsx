import Navbar from '@/components/navbar/Navbar';

export default async function Home() {
    await new Promise((res) => setTimeout(res, 2000));
    return (
        <div className="p-4">
            <Navbar />
        </div>
    );
}
