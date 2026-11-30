import Link from "next/link";
import Container from "./Container";
import Btn from "./Btn";
export default function Header() {
    return (
        <Container>
            <header className="mt-6 flex justify-between items-center">
                <Link href="/">logo</Link>
                <nav className="flex gap-2 items-center">
                    <Btn href="/login" className="ml-12 !border-primary bg-primary text-white">Se connecter</Btn>
                    <Btn href="/register" className="bg-surface">Se connecter</Btn>
                </nav>
            </header>
        </Container>
    );
}