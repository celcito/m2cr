import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

type ContactEmailProps = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function ContactEmail({ name, email, subject, message }: ContactEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Novo contato pelo site: {subject}</Preview>
      <Body style={body}>
        <Container style={container}>
          <Heading style={heading}>Novo contato pelo site</Heading>
          <Section style={field}>
            <Text style={label}>Nome</Text>
            <Text style={value}>{name}</Text>
          </Section>
          <Section style={field}>
            <Text style={label}>E-mail</Text>
            <Text style={value}>
              <a href={`mailto:${email}`} style={link}>
                {email}
              </a>
            </Text>
          </Section>
          <Section style={field}>
            <Text style={label}>Assunto</Text>
            <Text style={value}>{subject}</Text>
          </Section>
          <Section style={field}>
            <Text style={label}>Mensagem</Text>
            <Text style={value}>{message}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const body = {
  backgroundColor: "#f6f2f8",
  fontFamily: "Hanken Grotesk, -apple-system, sans-serif",
};
const container = {
  margin: "0 auto",
  padding: "32px 24px",
  maxWidth: "560px",
  backgroundColor: "#ffffff",
  borderRadius: "12px",
};
const heading = {
  fontSize: "22px",
  fontWeight: "600" as const,
  color: "#3b309e",
  margin: "0 0 24px",
};
const field = {
  marginBottom: "16px",
};
const label = {
  fontSize: "12px",
  fontWeight: "600" as const,
  letterSpacing: "0.05em",
  textTransform: "uppercase" as const,
  color: "#474553",
  margin: "0 0 4px",
};
const value = {
  fontSize: "16px",
  lineHeight: "24px",
  color: "#1b1b1f",
  margin: "0",
  whiteSpace: "pre-wrap" as const,
};
const link = {
  color: "#3b309e",
  textDecoration: "underline",
};
