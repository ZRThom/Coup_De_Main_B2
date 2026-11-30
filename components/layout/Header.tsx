import Link from "next/link";
import Container from "./Container";
export default function Header() {
    return (
        <Container>
        <header className="mt-6 flex justify-between items-center">
            <p>logo</p>
            <nav className="flex gap-2">

                <Link href="/">Accueil</Link>
                <Link href="/">chepa</Link>
                <Link href="/">chepa 2</Link>
                <Link href="/">chepa 3</Link>

            </nav>
        </header>
        </Container>
    );
}