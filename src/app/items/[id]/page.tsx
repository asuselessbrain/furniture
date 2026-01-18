interface ItemDetailsProps {
  params: {
    id: string;
  };
}

export default function ItemDetails({ params }: ItemDetailsProps) {
  return (
    <main>
      <h1>Item Details</h1>
      <p>Viewing item: {params.id}</p>
    </main>
  );
}
