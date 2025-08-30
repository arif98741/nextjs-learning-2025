export default async function AllReviews({
    params,
}: {
    params: Promise<{ productId: string }>;
}) {
    const { productId } = await params;
    return <h1>Showing all reviews for product { productId } </h1>
}