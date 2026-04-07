import CharacterInfo from "@/components/character";
import clientPromise from "@/lib/mongodb";

export default async function CharacterDetail({ params }) {
    const {id} = await params;

    let character;

    try {
        const client = await clientPromise;
        const db = client.db("rickmorty");

        character = await db.collection("characters").findOne({ id: Number(id) });

        if (!character) {
            return new Response('Character not found', { status: 404 });
        }

        character = {
            id: character.id,
            name: character.name,
            species: character.species,
            image: character.image
        };

    } catch (e) {
        console.error(e);
    }

    return (
        <>
            <CharacterInfo
                name={character.name}
                species={character.species}
                image={character.image}
            />
        </>
    )
    
}