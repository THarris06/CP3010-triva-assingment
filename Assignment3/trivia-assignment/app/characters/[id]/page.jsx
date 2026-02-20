import CharacterInfo from "@/components/character";

export default async function CharacterDetail({ params }) {
    const {id} = await params;

    const res = await fetch("https://rickandmortyapi.com/api/character/" + id)
    const character = await res.json();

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