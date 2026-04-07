import Link from "next/link"
import clientPromise from "@/lib/mongodb";

export default async function CharacterPage() {

    let characters = [];
    try {
        const client = await clientPromise;
        const db = client.db("rickmorty");

        characters = ( await db
            .collection("characters")
            .find({})
            .toArray()
        ).map((c) => ({
            id: c.id,
            name: c.name,
            image: c.image,
        }));

        characters.sort((a, b) => a.id - b.id);
        
    } catch (e) {
        console.error(e);
    }

    // console.log(characters);
    return (
        <>
            <h2>Characters</h2>

            {characters.map((character) => (
                <div key={character.id}>
                    <Link href={`/characters/${character.id}`}>
                        {character.name}
                    </Link>
                </div>
            ))}
        </>
    );
}