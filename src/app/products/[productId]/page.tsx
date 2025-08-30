export default async function ProductDetails({
    params,
}: {
    params: Promise<{ productId: string }>;
}) {

    const productId = (await params).productId;
    return <>
        <h1>Viewing data for:  {productId}</h1>
    </>
}