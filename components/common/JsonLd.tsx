type Props = {
  id?: string;
  data: Record<string, unknown>;
};

export function JsonLd({ id, data }: Props) {
  return (
    <script
      type="application/ld+json"
      id={id}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
