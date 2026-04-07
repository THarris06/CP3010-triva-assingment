import clientPromise from '../../../lib/mongodb';

export async function POST(request) {
  const client = await clientPromise;
  const db = client.db('rickmorty');

  const data = await request.json();

  if (!data || !data.id) {
    return new Response('Invalid character data', { status: 400 });
  }
  
  await db.collection('characters').insertOne(data);
  return new Response('Character added', { status: 201 });
}
