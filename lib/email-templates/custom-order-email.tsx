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

type CustomOrderEmailProps = {
  type: string;
  projectName: string;
  size: string;
  notes: string;
  hasFile: boolean;
};

export function CustomOrderEmail({
  type,
  projectName,
  size,
  notes,
  hasFile,
}: CustomOrderEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Pedido personalizado: {projectName}</Preview>
      <Body style={body}>
        <Container style={container}>
          <Heading style={heading}>Novo pedido personalizado</Heading>
          <Section style={field}>
            <Text style={label}>Tipo</Text>
            <Text style={value}>
              {type === "toy" ? "Brinquedo 3D" : "Cortador de Biscoito/Massinha"}
            </Text>
          </Section>
          <Section style={field}>
            <Text style={label}>Nome do Projeto</Text>
            <Text style={value}>{projectName}</Text>
          </Section>
          <Section style={field}>
            <Text style={label}>Tamanho</Text>
            <Text style={value}>{size}</Text>
          </Section>
          {notes && (
            <Section style={field}>
              <Text style={label}>Observações</Text>
              <Text style={value}>{notes}</Text>
            </Section>
          )}
          <Section style={field}>
            <Text style={label}>Arquivo</Text>
            <Text style={value}>
              {hasFile ? "Enviado (verificar storage)" : "Não enviado"}
            </Text>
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
const field = { marginBottom: "16px" };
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
