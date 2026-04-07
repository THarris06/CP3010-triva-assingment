import clientPromise from '../../../../lib/mongodb';

export async function GET(request, { params }) {
  const client = await clientPromise;
  const db = client.db('rickmorty');

  const { id } = await params;

  const character = await db.collection('characters').findOne({ id: Number(id) });
  
  if (!character) {
    return new Response('Character not found', { status: 404 });
  }
  return Response.json(character);
}
