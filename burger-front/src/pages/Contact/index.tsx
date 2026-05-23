import Button from "@/components/shared/Button";
import Container from "@/components/shared/Container";
import Input from "@/components/shared/Input";
import Section from "@/components/shared/Section";
import SectionTitle from "@/components/shared/SectionTitle";
import Textarea from "@/components/shared/Textarea";


export default function Contact() {
    return (
        <Section
            className="
                min-h-screen
                pt-40
            "
        >
            <Container className="max-w-3xl">
                <SectionTitle
                    center
                    badge="Contato"
                    title="Fale"
                    highlight="Conosco"
                    description="
                        Tem alguma dúvida?
                        Entre em contato.
                    "
                />

                <form
                    className="
                        mt-16
                        space-y-6
                    "
                >
                    <Input
                        placeholder="Seu nome"
                    />

                    <Input
                        type="email"
                        placeholder="Seu email"
                    />

                    <Textarea
                        rows={6}
                        placeholder="Sua mensagem"
                    />

                    <Button className="w-full">
                        Enviar Mensagem
                    </Button>
                </form>
            </Container>
        </Section>
    );
}